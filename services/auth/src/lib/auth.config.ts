import { Inject, Injectable } from '@nestjs/common';

import { MODULE_OPTIONS_TOKEN } from './auth.definition';
import type { AuthConfigType } from './types';

@Injectable()
export class AuthConfig {
  region: string;
  clientSecret: string;
  clientId: string;
  userPoolId: string;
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

  constructor(@Inject(MODULE_OPTIONS_TOKEN) config: AuthConfigType) {
    this.region = config.region;
    this.clientSecret = config.clientSecret;
    this.clientId = config.clientId;
    this.userPoolId = config.userPoolId;
    this.headers = config.headers;
    this.disableRoute = config.disableRoute;
  }
}
