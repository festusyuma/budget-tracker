import { AuthConfigType, AuthModule } from '@app/auth';
import { Module } from '@nestjs/common';

import { UserModule } from '../user/user.module';
import { EnvService } from '../util/env.service';
import { CustomAuthController } from './custom-auth.controller';
import { CustomAuthService } from './custom-auth.service';
import { OverrideService } from './override.service';

@Module({
  imports: [
    UserModule,
    AuthModule.registerAsync({
      async useFactory(env: EnvService) {
        const config: AuthConfigType = {
          region: env.get('REGION'),
          clientId: env.get('AUTH_CLIENT_ID'),
          clientSecret: env.get('AUTH_CLIENT_SECRET'),
          userPoolId: env.get('AUTH_ID'),
          disableRoute: {
            login: true,
            'create-user': true,
          },
        };

        return {
          ...config,
          AuthServiceOverride: new OverrideService(config),
        };
      },
      inject: [EnvService],
    }),
  ],
  controllers: [CustomAuthController],
  providers: [CustomAuthService],
  exports: [CustomAuthService, AuthModule],
})
export class CustomAuthModule {}
