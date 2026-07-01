import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
} from '@nestjs/common';
import type { Observable } from 'rxjs';

import type { FileModuleProps } from './file.definition';
import { MODULE_OPTIONS_TOKEN } from './file.definition';

const DISABLED_MESSAGE = 'this route is disabled';

export class FileRoutesGuard implements CanActivate {
  constructor(@Inject(MODULE_OPTIONS_TOKEN) private options: FileModuleProps) {}

  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    const disableRoute = this.options.disableRoute;

    if (!disableRoute) return true;
    if (disableRoute === '*') throw new ForbiddenException(DISABLED_MESSAGE);

    const request = context.switchToHttp().getRequest<{ url: string }>();
    const service =
      request.url.split('?')[0].replace(/\/+$/, '').split('/').at(-1) ?? '';

    if (disableRoute[service as keyof typeof disableRoute]) {
      throw new ForbiddenException(DISABLED_MESSAGE);
    }

    return true;
  }
}
