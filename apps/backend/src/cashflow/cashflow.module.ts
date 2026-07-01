import { Module } from '@nestjs/common';

import { CategoryModule } from '../category/category.module';
import { ProfileModule } from '../profile/profile.module';
import { RecurringModule } from '../recurring/recurring.module';
import { CashFlowController } from './cashflow.controller';
import { CashFlowRepo } from './cashflow.repo';
import { CashFlowService } from './cashflow.service';

@Module({
  imports: [ProfileModule, CategoryModule, RecurringModule],
  controllers: [CashFlowController],
  providers: [CashFlowService, CashFlowRepo],
})
export class CashFlowModule {}
