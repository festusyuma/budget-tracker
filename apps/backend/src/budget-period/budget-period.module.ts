import { Module } from '@nestjs/common';

import { ExpenseModule } from '../expense/expense.module';
import { BudgetPeriodController } from './budget-period.controller';
import { BudgetPeriodRepo } from './budget-period.repo';
import { BudgetPeriodService } from './budget-period.service';

@Module({
  imports: [ExpenseModule],
  controllers: [BudgetPeriodController],
  providers: [BudgetPeriodService, BudgetPeriodRepo],
})
export class BudgetPeriodModule {}
