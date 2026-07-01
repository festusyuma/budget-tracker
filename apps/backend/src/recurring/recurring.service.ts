import { Recurring } from '@app/schema';
import type { Body, Query } from '@fy-tools/rpc-server';
import { Injectable } from '@nestjs/common';

import { RecurringRepo } from './recurring.repo';
import { getRecurrings, updateRecurring } from './types';
import { getNextRecurringDate } from './util/next-date';

@Injectable()
export class RecurringService {
  constructor(private repo: RecurringRepo) {}

  create(userId: string, data: Omit<Recurring, 'id' | 'next_date'>) {
    return this.repo.create({
      ...data,
      user_id: userId,
      next_date: getNextRecurringDate(data.start_date, data.frequency),
    });
  }

  async update(userId: string, payload: Body<updateRecurring>) {
    const { id, ...rest } = payload;
    await this.repo.updateById(id, rest);
  }

  async list(userId: string, query: Query<getRecurrings>) {
    const filter = { userId, cycle_id: query.cycle_id, type: query.type };
    const [items, total] = await Promise.all([
      this.repo.list({ ...filter, page: query.page, size: query.size }),
      this.repo.count(filter),
    ]);
    return { items, total };
  }
}
