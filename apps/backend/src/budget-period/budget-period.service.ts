import { Body, Params, Query } from '@fy-tools/rpc-server';
import { HttpException, Injectable } from '@nestjs/common';
import { HttpStatusCode } from 'axios';

import { ExpenseService } from '../expense/expense.service';
import { BudgetPeriodRepo } from './budget-period.repo';
import {
  createBudgetPeriod,
  createBudgetPeriodReceipt,
  deleteBudgetPeriod,
  getBudgetPeriod,
  getBudgetPeriodHistory,
} from './types';

@Injectable()
export class BudgetPeriodService {
  constructor(
    private repo: BudgetPeriodRepo,
    private expenseService: ExpenseService
  ) {}

  async create(payload: Body<createBudgetPeriod>) {
    const { with_subscriptions, ...bp } = payload;
    const created = await this.repo.create(bp);

    if (with_subscriptions) {
      const subs = await this.repo.getSubscriptionsDueInRange({
        start_date: new Date(bp.start_date),
        end_date: new Date(bp.end_date),
      });

      if (subs.length) {
        await this.expenseService.create(
          subs.map((s) => ({
            name: s.name,
            category: s.category,
            amount: Number(s.amount),
            budget_period_id: created.id,
            subscription_id: s.id,
            due_date: s.next_date,
          }))
        );
      }
    }
  }

  list() {
    return this.repo.list();
  }

  async remove(params: Params<deleteBudgetPeriod>) {
    await this.repo.deleteById(params.budget_period_id);
  }

  async get(params: Params<getBudgetPeriod>) {
    const [budgetPeriod, incomeRows, expenseRows] = await Promise.all([
      this.repo.getById(params.budget_period_id),
      this.repo.getIncomes(params.budget_period_id),
      this.repo.getExpenses(params.budget_period_id),
    ]);

    if (!budgetPeriod) {
      throw new HttpException(
        'invalid budget period id',
        HttpStatusCode.BadRequest
      );
    }

    return Object.assign({}, budgetPeriod, {
      income: incomeRows.map((i) => ({ ...i, amount: Number(i.amount) })),
      expenses: expenseRows.map((i) => ({ ...i, amount: Number(i.amount) })),
    });
  }

  history(query: Query<getBudgetPeriodHistory>) {
    return this.repo.history({
      start_date: query.start_date,
      end_date: query.end_date,
    });
  }

  async createFromReceipt(
    params: Params<createBudgetPeriodReceipt>,
    payload: Body<createBudgetPeriodReceipt>
  ) {
    const parsed = await this.expenseService.extractExpensesFromReceipt(
      payload.receipt_url
    );

    if (!parsed.length) {
      throw new HttpException(
        'unable to extract any expense',
        HttpStatusCode.BadRequest
      );
    }

    await this.expenseService.create(
      parsed.map((e) => ({
        name: e.name,
        category: e.category ?? 'uncategorized',
        amount: e.amount,
        budget_period_id: params.budget_period_id,
        due_date: e.paid_date,
        paid_date: e.paid_date,
        receipt_url: payload.receipt_url,
      }))
    );
  }
}
