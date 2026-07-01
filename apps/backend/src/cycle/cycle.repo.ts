import { Injectable } from '@nestjs/common';
import { Insertable } from 'kysely';
import { DateTime } from 'luxon';

import { DbService } from '../db/db.service';
import type { Cycle } from '../db/types';

@Injectable()
export class CycleRepo {
  constructor(private db: DbService) {}

  create(data: Insertable<Cycle>) {
    return this.db
      .insertInto('Cycle')
      .values(data)
      .returningAll()
      .onConflict((cb) =>
        cb.columns(['user_id', 'start_date', 'end_date']).doNothing()
      )
      .executeTakeFirstOrThrow();
  }

  list(filter: {
    userId: string;
    start_date?: Date;
    end_date?: Date;
    page: number;
    size: number;
  }) {
    let qb = this.db
      .selectFrom('Cycle')
      .selectAll()
      .where('user_id', '=', filter.userId)
      .orderBy('start_date', 'desc');

    if (filter.start_date) {
      qb = qb.where('start_date', '>=', filter.start_date);
    }
    if (filter.end_date) {
      qb = qb.where('end_date', '<=', filter.end_date);
    }

    return qb
      .limit(filter.size)
      .offset(filter.page * filter.size)
      .execute();
  }

  async count(filter: { userId: string; start_date?: Date; end_date?: Date }) {
    let qb = this.db
      .selectFrom('Cycle')
      .select((eb) => eb.fn.countAll<number>().as('total'))
      .where('user_id', '=', filter.userId);

    if (filter.start_date) {
      qb = qb.where('start_date', '>=', filter.start_date);
    }
    if (filter.end_date) {
      qb = qb.where('end_date', '<=', filter.end_date);
    }

    const { total } = await qb.executeTakeFirstOrThrow();
    return Number(total);
  }

  getCurrent(userId: string) {
    const today = DateTime.now().startOf('day').toJSDate();
    return this.db
      .selectFrom('Cycle')
      .selectAll()
      .where('user_id', '=', userId)
      .where('start_date', '<=', today)
      .where('end_date', '>=', today)
      .executeTakeFirst();
  }

  getById(userId: string, id: string) {
    return this.db
      .selectFrom('Cycle')
      .selectAll()
      .where('user_id', '=', userId)
      .where('id', '=', id)
      .executeTakeFirst();
  }

  endById(id: string, endDate: Date) {
    return this.db
      .updateTable('Cycle')
      .set({ end_date: endDate })
      .where('id', '=', id)
      .executeTakeFirst();
  }
}
