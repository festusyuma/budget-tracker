import type { Body, Params } from '@fy-tools/rpc-server';

import { ExpenseService } from './expense.service';
import { createExpense, deleteExpense, expense, updateExpense } from './types';

@expense.Controller
export class ExpenseController {
  constructor(private service: ExpenseService) {}

  @createExpense.Handler
  async create(@createExpense.Body() body: Body<createExpense>) {
    await this.service.create(body);
  }

  @updateExpense.Handler
  async update(@updateExpense.Body() body: Body<updateExpense>) {
    await this.service.update(body);
  }

  @deleteExpense.Handler
  async remove(@deleteExpense.Param() params: Params<deleteExpense>) {
    await this.service.remove(params);
  }
}
