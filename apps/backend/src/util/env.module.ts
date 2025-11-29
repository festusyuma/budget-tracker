import { EnvModule as BaseEnvModule } from '@app/env';
import { Module } from '@nestjs/common';

import { EnvSchema, EnvService } from './env.service';

@Module({
  imports: [
    BaseEnvModule.register({
      secretNames: [process.env['SECRET_NAME']],
      schema: EnvSchema,
    }),
  ],
  providers: [EnvService],
  exports: [EnvService],
})
export class EnvModule {}
