import { CognitoException } from '@app/auth';
import type { Body } from '@fy-tools/rpc-server';
import { UseFilters } from '@nestjs/common';

import {
  createUserRoute,
  customAuthController,
  loginRoute,
} from '../schema/app';
import { CustomAuthService } from './custom-auth.service';

@customAuthController.Controller
@UseFilters(CognitoException)
export class CustomAuthController {
  constructor(private service: CustomAuthService) {}

  @createUserRoute.Handler
  async signup(@createUserRoute.Body() body: Body<createUserRoute>) {
    return this.service.signup(body);
  }

  @loginRoute.Handler
  async login(@loginRoute.Body() body: Body<loginRoute>) {
    return this.service.login(body);
  }
}
