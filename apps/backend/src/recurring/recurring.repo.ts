import { Injectable } from '@nestjs/common';
import { Insertable, Updateable } from 'kysely';

import { DbService } from '../db/db.service';
import type { CashFlowType } from '../db/enums';
import type { Recurring } from '../db/types';

@Injectable()
export class RecurringRepo {
  constructor(private db: DbService) {}

  create(data: Insertable<Recurring>) {
    return this.db
      .insertInto('Recurring')
      .values(data)
      .returningAll()
      .executeTakeFirstOrThrow();
  }

  list(filter: {
    userId: string;
    cycle_id: string;
    type: CashFlowType;
    page: number;
    size: number;
  }) {
    return this.db
      .selectFrom('Recurring as r')
      .innerJoin('CashFlow as cf', 'cf.recurring_id', 'r.id')
      .where('r.user_id', '=', filter.userId)
      .where('cf.cycle_id', '=', filter.cycle_id)
      .where('cf.type', '=', filter.type)
      .selectAll('r')
      .distinct()
      .orderBy('r.next_date', 'asc')
      .limit(filter.size)
      .offset(filter.page * filter.size)
      .execute();
  }

  async count(filter: { userId: string; cycle_id: string; type: CashFlowType }) {
    const { total } = await this.db
      .selectFrom('Recurring as r')
      .innerJoin('CashFlow as cf', 'cf.recurring_id', 'r.id')
      .select((eb) => eb.fn.countAll<number>().as('total'))
      .where('r.user_id', '=', filter.userId)
      .where('cf.cycle_id', '=', filter.cycle_id)
      .where('cf.type', '=', filter.type)
      .executeTakeFirstOrThrow();
    return Number(total);
  }

  updateById(id: string, data: Updateable<Recurring>) {
    return this.db
      .updateTable('Recurring')
      .set(data)
      .where('id', '=', id)
      .executeTakeFirst();
  }
}
