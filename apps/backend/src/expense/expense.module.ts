import { Module } from '@nestjs/common';

import { ExpenseController } from './expense.controller';
import { ExpenseRepo } from './expense.repo';
import { ExpenseService } from './expense.service';

@Module({
  controllers: [ExpenseController],
  providers: [ExpenseService, ExpenseRepo],
  exports: [ExpenseService],
})
export class ExpenseModule {}
