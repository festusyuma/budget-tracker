import 'fastify';

import type { ChallengeNameType } from '@aws-sdk/client-cognito-identity-provider';

export type AuthConfigType = {
  region: string;
  clientSecret: string;
  clientId: string;
  userPoolId: string;
  AuthServiceOverride?: object;
  headers?: {
    access?: string;
  };
  disableRoute?: {
    login?: true;
    'create-user'?: true;
    'validate-token'?: true;
    'refresh-token'?: true;
    'forgot-password'?: true;
    'change-password'?: true;
    'reset-password'?: true;
    'set-password'?: true;
    logout?: true;
  };
};

export type AuthUser = {
  attributes?: Record<string, string | undefined>;
  username: string;
  group?: string;
};

export type AuthResponse =
  | {
      nextStep: 'DONE';
      authToken: { access: string; refresh?: string; expiresIn?: number };
    }
  | {
      nextStep: ChallengeNameType;
      session?: string;
      parameters: Record<string, string>;
    };

declare module 'fastify' {
  interface FastifyRequest {
    refreshToken?: string;
    accessToken?: string;
    user?: unknown;
  }
}
