import type { Body, Params } from '@fy-tools/rpc-server';

import { IncomeService } from './income.service';
import { createIncome, deleteIncome, income, updateIncome } from './types';

@income.Controller
export class IncomeController {
  constructor(private service: IncomeService) {}

  @createIncome.Handler
  async create(@createIncome.Body() body: Body<createIncome>) {
    await this.service.create(body);
  }

  @updateIncome.Handler
  async update(@updateIncome.Body() body: Body<updateIncome>) {
    await this.service.update(body);
  }

  @deleteIncome.Handler
  async remove(@deleteIncome.Param() params: Params<deleteIncome>) {
    await this.service.remove(params);
  }
}
