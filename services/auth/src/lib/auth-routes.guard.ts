import { CanActivate, ExecutionContext, Inject } from '@nestjs/common';
import type { Observable } from 'rxjs';

import { AuthConfig } from './auth.config';
import { MODULE_OPTIONS_TOKEN } from './auth.definition';

export class AuthRoutesGuard implements CanActivate {
  constructor(@Inject(MODULE_OPTIONS_TOKEN) private options: AuthConfig) {}

  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    if (!this.options?.disableRoute) return true;
    type RouteService = keyof typeof this.options.disableRoute;

    const request = context.switchToHttp().getRequest();
    const service: RouteService = request.url
      .replace(/\/+$/, '')
      .split('/')
      .at(-1);

    return !this.options.disableRoute?.[service];
  }
}
