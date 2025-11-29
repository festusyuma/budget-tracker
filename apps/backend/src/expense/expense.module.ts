import { Module } from '@nestjs/common';

import { ExpenseController } from './expense.controller';
import { ExpenseRepo } from './expense.repo';
import { ExpenseService } from './expense.service';

@Module({
  controllers: [ExpenseController],
  providers: [ExpenseService, ExpenseRepo],
})
export class ExpenseModule {}
