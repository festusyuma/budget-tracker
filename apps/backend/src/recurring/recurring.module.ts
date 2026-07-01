import { Module } from '@nestjs/common';

import { ProfileModule } from '../profile/profile.module';
import { RecurringController } from './recurring.controller';
import { RecurringRepo } from './recurring.repo';
import { RecurringService } from './recurring.service';

@Module({
  imports: [ProfileModule],
  controllers: [RecurringController],
  providers: [RecurringService, RecurringRepo],
  exports: [RecurringService],
})
export class RecurringModule {}
