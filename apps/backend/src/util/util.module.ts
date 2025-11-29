// import { CacheModule } from '@nestjs/cache-manager';
// import { EmailModule } from '@app/email';
import { FileModule } from '@app/file';
import { Global, Module } from '@nestjs/common';

import { EnvModule } from './env.module';
import { EnvService } from './env.service';
import { ModelService } from './model.service';
// import { SnsService } from './sns.service';

@Global()
@Module({
  imports: [
    EnvModule,
    // CacheModule.register(),
    FileModule.registerAsync({
      async useFactory(env: EnvService) {
        return {
          bucketName: env.get('STORAGE_NAME'),
          tableName: '',
          storageDomain: env.get('STORAGE_DOMAIN'),
        };
      },
      inject: [EnvService],
    }),
    // EmailModule.registerAsync({
    //   async useFactory() {
    //     return {
    //       templates: {},
    //     };
    //   },
    // }),
  ],
  providers: [ModelService],
  exports: [EnvModule, ModelService],
})
export class UtilModule {}
