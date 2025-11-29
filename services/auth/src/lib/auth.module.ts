import {
  DynamicModule,
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';

import { AuthConfig } from './auth.config';
import { AuthController } from './auth.controller';
import {
  ASYNC_OPTIONS_TYPE,
  ConfigurableModuleClass,
  MODULE_OPTIONS_TOKEN,
  OPTIONS_TYPE,
} from './auth.definition';
import { AuthMiddleware } from './auth.middleware';
import { AuthService } from './auth.service';
import { AuthConfigType } from './types';

@Module({
  controllers: [AuthController],
  providers: [
    {
      provide: AuthService,
      useFactory(options: AuthConfigType) {
        if (options.AuthServiceOverride) return options.AuthServiceOverride;
        return new AuthService(options);
      },
      inject: [MODULE_OPTIONS_TOKEN],
    },
    AuthConfig,
  ],
  exports: [AuthService, AuthConfig],
})
export class AuthModule extends ConfigurableModuleClass implements NestModule {
  register(options: typeof OPTIONS_TYPE): DynamicModule {
    return { ...super.register(options) };
  }

  registerAsync(options: typeof ASYNC_OPTIONS_TYPE): DynamicModule {
    return { ...super.registerAsync(options) };
  }

  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .exclude(
        { path: 'auth/login', method: RequestMethod.POST },
        { path: 'auth/forgot-password', method: RequestMethod.POST },
        { path: 'auth/reset-password', method: RequestMethod.PATCH }
      )
      .forRoutes(AuthController);
  }
}
