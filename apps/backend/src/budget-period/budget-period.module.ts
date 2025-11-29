import { Module } from '@nestjs/common';

import { BudgetPeriodController } from './budget-period.controller';
import { BudgetPeriodRepo } from './budget-period.repo';
import { BudgetPeriodService } from './budget-period.service';

@Module({
  controllers: [BudgetPeriodController],
  providers: [BudgetPeriodService, BudgetPeriodRepo],
})
export class BudgetPeriodModule {}
