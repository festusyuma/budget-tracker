import { Body, Params } from '@fy-tools/rpc-server';
import { Injectable } from '@nestjs/common';

import { ExpenseRepo } from './expense.repo';
import { createExpense, deleteExpense, updateExpense } from './types';

@Injectable()
export class ExpenseService {
  constructor(private repo: ExpenseRepo) {}

  async create(payload: Body<createExpense>) {
    await this.repo.create({
      ...payload,
      amount: payload.amount.toString(),
    });
  }

  async update(payload: Body<updateExpense>) {
    await this.repo.updateById(payload.id, {
      ...payload,
      amount: payload.amount.toString(),
    });
  }

  async remove(params: Params<deleteExpense>) {
    await this.repo.deleteById(params.expense_id);
  }
}
