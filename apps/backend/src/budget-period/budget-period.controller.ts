import type { Body, Params, Query } from '@fy-tools/rpc-server';

import { BudgetPeriodService } from './budget-period.service';
import {
  budgetPeriod,
  createBudgetPeriod,
  createBudgetPeriodReceipt,
  deleteBudgetPeriod,
  getBudgetPeriod,
  getBudgetPeriodHistory,
  getBudgetPeriods,
} from './types';

@budgetPeriod.Controller
export class BudgetPeriodController {
  constructor(private service: BudgetPeriodService) {}

  @createBudgetPeriod.Handler
  async create(@createBudgetPeriod.Body() body: Body<createBudgetPeriod>) {
    await this.service.create(body);
  }

  @getBudgetPeriods.Handler
  async list(@getBudgetPeriods.Query() _q: Query<getBudgetPeriods>) {
    const data = await this.service.list();
    return { data };
  }

  @getBudgetPeriod.Handler
  async get(@getBudgetPeriod.Param() params: Params<getBudgetPeriod>) {
    const data = await this.service.get(params);
    return { data };
  }

  @deleteBudgetPeriod.Handler
  async remove(@deleteBudgetPeriod.Param() params: Params<deleteBudgetPeriod>) {
    await this.service.remove(params);
  }

  @getBudgetPeriodHistory.Handler
  async history(
    @getBudgetPeriodHistory.Query() query: Query<getBudgetPeriodHistory>
  ) {
    const data = await this.service.history(query);
    return { data };
  }

  @createBudgetPeriodReceipt.Handler
  async createReceipt(
    @createBudgetPeriodReceipt.Param()
    params: Params<createBudgetPeriodReceipt>,
    @createBudgetPeriodReceipt.Body() body: Body<createBudgetPeriodReceipt>
  ) {
    await this.service.createFromReceipt(params, body);
  }
}
