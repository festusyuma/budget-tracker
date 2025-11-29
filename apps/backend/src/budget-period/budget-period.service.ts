import { Body, Params, Query } from '@fy-tools/rpc-server';
import { Injectable } from '@nestjs/common';

import { BudgetPeriodRepo } from './budget-period.repo';
import {
  createBudgetPeriod,
  deleteBudgetPeriod,
  getBudgetPeriod,
  getBudgetPeriodHistory,
} from './types';

@Injectable()
export class BudgetPeriodService {
  constructor(private repo: BudgetPeriodRepo) {}

  async create(payload: Body<createBudgetPeriod>) {
    const { with_subscriptions, ...bp } = payload;
    const created = await this.repo.create(bp);
    if (with_subscriptions) {
      await this.repo.attachAllSubscriptions(created.id);
    }
  }

  list() {
    return this.repo.list();
  }

  async get(params: Params<getBudgetPeriod>) {
    const base = await this.repo.getById(params.budget_period_id);
    if (!base) return null;

    const [income, expenses, subscriptions] = await Promise.all([
      this.repo.getIncomes(base.id),
      this.repo.getExpenses(base.id),
      this.repo.getSubscriptions(base.id),
    ]);

    return { ...base, income, expenses, subscriptions };
  }

  async remove(params: Params<deleteBudgetPeriod>) {
    await this.repo.deleteById(params.budget_period_id);
  }

  history(query: Query<getBudgetPeriodHistory>) {
    return this.repo.history({
      start_date: query.start_date,
      end_date: query.end_date,
    });
  }
}
