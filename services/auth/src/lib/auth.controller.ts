import type { Body } from '@fy-tools/rpc-server';
import { UseFilters, UseGuards } from '@nestjs/common';

import { AccessToken } from './auth.decorators';
import {
  changePasswordRoute,
  controller,
  createUserRoute,
  forgotPasswordRoute,
  loginRoute,
  logoutRoute,
  refreshTokenRoute,
  resetPasswordRoute,
  setPasswordRoute,
  verifyTokenRoute,
} from './auth.schema';
import { AuthService } from './auth.service';
import { AuthRoutesGuard } from './auth-routes.guard';
import { CognitoException } from './cognito.exception';

@controller.Controller
@UseFilters(CognitoException)
@UseGuards(AuthRoutesGuard)
export class AuthController {
  constructor(private authService: AuthService) {}

  @loginRoute.Handler
  login(@loginRoute.Body() body: Body<loginRoute>) {
    return this.authService.login(body);
  }

  @createUserRoute.Handler
  createUser(@createUserRoute.Body() body: Body<createUserRoute>) {
    return this.authService.createUser(body);
  }

  @setPasswordRoute.Handler
  setPassword(@setPasswordRoute.Body() body: Body<setPasswordRoute>) {
    return this.authService.setPassword(body);
  }

  @changePasswordRoute.Handler
  changePassword(
    @AccessToken() accessToken: string,
    @changePasswordRoute.Body() body: Body<changePasswordRoute>
  ) {
    return this.authService.changePassword(accessToken, body);
  }

  @forgotPasswordRoute.Handler
  forgotPassword(@forgotPasswordRoute.Body() body: Body<forgotPasswordRoute>) {
    return this.authService.forgotPassword(body);
  }

  @resetPasswordRoute.Handler
  resetPassword(@resetPasswordRoute.Body() body: Body<resetPasswordRoute>) {
    return this.authService.resetPassword(body);
  }

  @refreshTokenRoute.Handler
  refreshToken(@refreshTokenRoute.Body() body: Body<refreshTokenRoute>) {
    return this.authService.refreshToken(body);
  }

  @verifyTokenRoute.Handler
  validateToken(@AccessToken() accessToken: string) {
    return this.authService.fetchUser(accessToken);
  }

  @logoutRoute.Handler
  logout(
    @AccessToken() accessToken: string,
    @logoutRoute.Body() body: Body<logoutRoute>
  ) {
    return this.authService.logout(accessToken, body);
  }
}
