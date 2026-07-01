import { FileModule } from '@app/file';
import { Global, Module } from '@nestjs/common';

import { EnvModule } from './env.module';
import { EnvService } from './env.service';
import { ModelService } from './model.service';

@Global()
@Module({
  imports: [
    EnvModule,
    FileModule.registerAsync({
      async useFactory(env: EnvService) {
        return {
          bucketName: env.get('STORAGE_NAME'),
          tableName: '',
          storageDomain: env.get('STORAGE_DOMAIN'),
          disableRoute: '*',
        };
      },
      inject: [EnvService],
    }),
  ],
  providers: [ModelService],
  exports: [EnvModule, ModelService, FileModule],
})
export class UtilModule {}
