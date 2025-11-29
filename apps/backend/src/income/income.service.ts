import { Body, Params } from '@fy-tools/rpc-server';
import { Injectable } from '@nestjs/common';

import { IncomeRepo } from './income.repo';
import { createIncome, deleteIncome, updateIncome } from './types';

@Injectable()
export class IncomeService {
  constructor(private repo: IncomeRepo) {}

  async create(payload: Body<createIncome>) {
    await this.repo.create({
      ...payload,
      amount: payload.amount.toString(),
    });
  }

  async update(payload: Body<updateIncome>) {
    await this.repo.updateById(payload.id, {
      ...payload,
      amount: payload.amount.toString(),
    });
  }

  async remove(params: Params<deleteIncome>) {
    await this.repo.deleteById(params.income_id);
  }
}
