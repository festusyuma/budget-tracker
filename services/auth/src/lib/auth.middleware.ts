import { Injectable, NestMiddleware } from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';

import { AuthConfig } from './auth.config';
import { AuthService } from './auth.service';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private config: AuthConfig, private authService: AuthService) {}

  async use(req: FastifyRequest, res: FastifyReply, next: () => void) {
    const accessToken = req.headers[
      this.config.headers?.access ?? 'authorization'
    ] as string;

    if (!accessToken) return next();

    const [_, token] = accessToken.split('Bearer');
    req.accessToken = token.trim();

    try {
      const user = await this.authService.fetchUser(req.accessToken);
      if (user) req.user = user;
    } catch (_) {
      console.error('middleware error', _);
      /* empty */
    }

    next();
  }
}
