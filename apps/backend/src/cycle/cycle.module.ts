import { Module } from '@nestjs/common';

import { ProfileModule } from '../profile/profile.module';
import { CycleController } from './cycle.controller';
import { CycleRepo } from './cycle.repo';
import { CycleService } from './cycle.service';

@Module({
  imports: [ProfileModule],
  controllers: [CycleController],
  providers: [CycleService, CycleRepo],
})
export class CycleModule {}
