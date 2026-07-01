import {
  AdminAddUserToGroupCommand,
  AdminCreateUserCommand,
  AdminGetUserCommand,
  AdminInitiateAuthCommand,
  AdminInitiateAuthResponse,
  AdminListGroupsForUserCommand,
  AdminRespondToAuthChallengeCommand,
  AdminRespondToAuthChallengeResponse,
  AdminSetUserPasswordCommand,
  AdminUpdateUserAttributesCommand,
  AttributeType,
  AuthFlowType,
  ChallengeNameType,
  ChangePasswordCommand,
  CognitoIdentityProviderClient,
  ConfirmForgotPasswordCommand,
  ForgotPasswordCommand,
  GetUserCommand,
  GlobalSignOutCommand,
  UsernameExistsException,
} from '@aws-sdk/client-cognito-identity-provider';
import { Body } from '@fy-tools/rpc-server';
import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { createHmac } from 'crypto';

import { AuthConfig } from './auth.config';
import {
  changePasswordRoute,
  createUserRoute,
  forgotPasswordRoute,
  loginRoute,
  logoutRoute,
  refreshTokenRoute,
  resetPasswordRoute,
  setPasswordRoute,
} from './auth.schema';
import type { AuthResponse } from './types';

@Injectable()
export class AuthService extends CognitoIdentityProviderClient {
  constructor(private options: AuthConfig) {
    super({ region: options.region });
  }

  async fetchByUsername(username: string) {
    const res = await this.send(
      new AdminGetUserCommand({
        UserPoolId: this.options.userPoolId,
        Username: username,
      })
    );

    if (!res.Username) return null;

    const attributes = Object.fromEntries(
      res.UserAttributes?.map((attr) => [attr.Name, attr.Value]) ?? []
    );

    return {
      username: res.Username,
      created_at: res.UserCreateDate,
      updated_at: res.UserLastModifiedDate,
      enabled: res.Enabled,
      status: res.UserStatus,
      attributes,
    };
  }

  async createUser(
    payload: Body<createUserRoute> & { verified?: boolean; group?: string }
  ) {
    const attributes: AttributeType[] = [];

    for (const key in payload.attributes) {
      attributes.push({
        Name: key,
        Value: payload.attributes[key]?.toString(),
      });
    }

    let username: string | undefined;
    let res;

    try {
      res = await this.send(
        new AdminCreateUserCommand({
          UserPoolId: this.options.userPoolId,
          Username: payload.username,
          UserAttributes: attributes,
          TemporaryPassword: payload.password,
        })
      );

      if (res.User?.Username) username = res.User.Username;
    } catch (e) {
      if (!(e instanceof UsernameExistsException)) throw e;

      let loginRes;

      try {
        loginRes = await this.send(
          new AdminInitiateAuthCommand({
            AuthFlow: AuthFlowType.ADMIN_USER_PASSWORD_AUTH,
            ClientId: this.options.clientId,
            UserPoolId: this.options.userPoolId,
            AuthParameters: {
              SECRET_HASH: this.createHash(payload.username),
              USERNAME: payload.username,
              PASSWORD: payload.password,
            },
          })
        );
      } catch {
        throw e;
      }

      if (!loginRes.AuthenticationResult?.AccessToken) {
        throw e;
      }

      username = payload.username;
    }

    if (!username) {
      throw new HttpException(
        { message: 'unable to create user' },
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }

    await this.send(
      new AdminSetUserPasswordCommand({
        UserPoolId: this.options.userPoolId,
        Username: username,
        Password: payload.password,
        Permanent: true,
      })
    );

    if (payload.verified && payload.attributes?.['email']) {
      try {
        await this.send(
          new AdminUpdateUserAttributesCommand({
            UserAttributes: [{ Name: 'email_verified', Value: 'true' }],
            UserPoolId: this.options.userPoolId,
            Username: username,
          })
        );
      } catch (e) {
        Logger.error(`unable to verify user`, e);
      }
    }

    if (payload.group) {
      try {
        await this.send(
          new AdminAddUserToGroupCommand({
            GroupName: payload.group,
            UserPoolId: this.options.userPoolId,
            Username: username,
          })
        );
      } catch (e) {
        Logger.error(`unable to add user to group ${payload.group}`, e);
      }
    }

    return { created: true };
  }

  async login(payload: Body<loginRoute>) {
    const res = await this.send(
      new AdminInitiateAuthCommand({
        AuthFlow: AuthFlowType.ADMIN_USER_PASSWORD_AUTH,
        ClientId: this.options.clientId,
        UserPoolId: this.options.userPoolId,
        AuthParameters: {
          SECRET_HASH: this.createHash(payload.username),
          USERNAME: payload.username,
          PASSWORD: payload.password,
        },
      })
    );

    return this.sendAuthResponse(res);
  }

  async setPassword(payload: Body<setPasswordRoute>) {
    const res = await this.send(
      new AdminRespondToAuthChallengeCommand({
        ChallengeName: ChallengeNameType.NEW_PASSWORD_REQUIRED,
        ClientId: this.options.clientId,
        UserPoolId: this.options.userPoolId,
        Session: payload.session,
        ChallengeResponses: {
          USERNAME: payload.username,
          NEW_PASSWORD: payload.password,
          SECRET_HASH: this.createHash(payload.username),
        },
      })
    );

    return this.sendAuthResponse(res);
  }

  async changePassword(
    accessToken: string,
    payload: Body<changePasswordRoute>
  ) {
    await this.send(
      new ChangePasswordCommand({
        AccessToken: accessToken,
        PreviousPassword: payload.oldPassword,
        ProposedPassword: payload.newPassword,
      })
    );

    return;
  }

  async logout(accessToken: string, _payload: Body<logoutRoute>) {
    await this.send(
      new GlobalSignOutCommand({
        AccessToken: accessToken,
      })
    );
  }

  async refreshToken(payload: Body<refreshTokenRoute>) {
    const res = await this.send(
      new AdminInitiateAuthCommand({
        AuthFlow: AuthFlowType.REFRESH_TOKEN_AUTH,
        ClientId: this.options.clientId,
        UserPoolId: this.options.userPoolId,
        AuthParameters: {
          REFRESH_TOKEN: payload.refreshToken,
          SECRET_HASH: this.createHash(payload.username),
        },
      })
    );

    return this.sendAuthResponse(res);
  }

  async forgotPassword(payload: Body<forgotPasswordRoute>) {
    const res = await this.send(
      new ForgotPasswordCommand({
        ClientId: this.options.clientId,
        Username: payload.username,
        SecretHash: this.createHash(payload.username),
      })
    );

    if (!res.CodeDeliveryDetails?.AttributeName) {
      throw new HttpException(
        { message: 'error sending reset code' },
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }

    return;
  }

  async resetPassword(payload: Body<resetPasswordRoute>) {
    await this.send(
      new ConfirmForgotPasswordCommand({
        ClientId: this.options.clientId,
        Username: payload.username,
        ConfirmationCode: payload.confirmationCode,
        Password: payload.password,
        SecretHash: this.createHash(payload.username),
      })
    );

    return;
  }

  async fetchUser(accessToken: string) {
    const userAttributes = await this.send(
      new GetUserCommand({
        AccessToken: accessToken,
      })
    );

    if (!userAttributes.Username)
      throw new HttpException(
        { message: 'user not found' },
        HttpStatus.UNAUTHORIZED
      );

    const attributes: Record<string, string | undefined> = {};

    if (userAttributes.UserAttributes?.length) {
      for (const attribute of userAttributes.UserAttributes) {
        attributes[attribute.Name ?? ''] = attribute.Value;
      }
    }

    const groupsRes = await this.send(
      new AdminListGroupsForUserCommand({
        UserPoolId: this.options.userPoolId,
        Username: userAttributes.Username,
      })
    );

    const groups = groupsRes.Groups?.map((group) => group.GroupName) ?? [];

    return {
      attributes,
      username: userAttributes.Username,
      group: groups?.[0],
    };
  }

  createHash(username: string) {
    return createHmac('sha256', this.options.clientSecret ?? '')
      .update(`${username}${this.options.clientId}`)
      .digest('base64');
  }

  sendAuthResponse(
    res: AdminInitiateAuthResponse | AdminRespondToAuthChallengeResponse
  ): AuthResponse {
    if (res.AuthenticationResult?.AccessToken) {
      return {
        nextStep: 'DONE',
        authToken: {
          access: res.AuthenticationResult.AccessToken,
          refresh: res.AuthenticationResult.RefreshToken,
          expiresIn: res.AuthenticationResult.ExpiresIn,
        },
      };
    }

    if (!res.ChallengeName) {
      throw new HttpException(
        { message: 'unknown server error' },
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }

    return {
      nextStep: res.ChallengeName,
      session: res.Session,
      parameters: res.ChallengeParameters ?? {},
    };
  }
}
