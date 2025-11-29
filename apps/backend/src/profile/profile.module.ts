import { AuthConfigType, AuthModule } from '@app/auth';
import { Module } from '@nestjs/common';

import { DbService } from '../db/db.service';
import { EnvService } from '../util/env.service';
import { OverrideService } from './override.service';
import { ProfileController } from './profile.controller';
import { ProfileRepo } from './profile.repo';
import { ProfileService } from './profile.service';

@Module({
  imports: [
    AuthModule.registerAsync({
      async useFactory(env: EnvService, db: DbService) {
        const config: AuthConfigType = {
          region: env.get('REGION'),
          clientId: env.get('AUTH_CLIENT_ID'),
          clientSecret: env.get('AUTH_CLIENT_SECRET'),
          userPoolId: env.get('AUTH_ID'),
        };

        return {
          ...config,
          AuthServiceOverride: new OverrideService(config, new ProfileRepo(db)),
        };
      },
      inject: [EnvService, DbService],
    }),
  ],
  controllers: [ProfileController],
  providers: [ProfileService, ProfileRepo],
  exports: [ProfileService, AuthModule],
})
export class ProfileModule {}
