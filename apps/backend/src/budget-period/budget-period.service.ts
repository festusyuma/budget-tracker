import { Body, Params, Query } from '@fy-tools/rpc-server';
import { Injectable } from '@nestjs/common';

import { BudgetPeriodRepo } from './budget-period.repo';
import {
  createBudgetPeriod,
  deleteBudgetPeriod,
  getBudgetPeriodHistory,
} from './types';

@Injectable()
export class BudgetPeriodService {
  constructor(private repo: BudgetPeriodRepo) {}

  async create(payload: Body<createBudgetPeriod>) {
    const { with_subscriptions: _with_subscriptions, ...bp } = payload;
    await this.repo.create(bp);
  }

  list() {
    return this.repo.list();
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
