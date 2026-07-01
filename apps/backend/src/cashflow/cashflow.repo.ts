import { Injectable } from '@nestjs/common';
import { Insertable, Updateable } from 'kysely';

import { DbService } from '../db/db.service';
import type { CashFlowType } from '../db/enums';
import type { CashFlow } from '../db/types';

@Injectable()
export class CashFlowRepo {
  constructor(private db: DbService) {}

  create(data: Insertable<CashFlow>) {
    return this.db
      .insertInto('CashFlow')
      .values(data)
      .returningAll()
      .executeTakeFirstOrThrow();
  }

  findById(userId: string, id: string) {
    return this.db
      .selectFrom('CashFlow')
      .selectAll()
      .where('id', '=', id)
      .where('user_id', '=', userId)
      .executeTakeFirst();
  }

  updateById(id: string, data: Updateable<CashFlow>) {
    return this.db
      .updateTable('CashFlow')
      .set(data)
      .where('id', '=', id)
      .executeTakeFirst();
  }

  list(filter: {
    userId: string;
    cycle_id: string;
    type: CashFlowType;
    page: number;
    size: number;
  }) {
    return this.db
      .selectFrom('CashFlow')
      .selectAll()
      .where('user_id', '=', filter.userId)
      .where('cycle_id', '=', filter.cycle_id)
      .where('type', '=', filter.type)
      .orderBy('paid_date', 'desc')
      .limit(filter.size)
      .offset(filter.page * filter.size)
      .execute();
  }

  async count(filter: {
    userId: string;
    cycle_id: string;
    type: CashFlowType;
  }) {
    const { total } = await this.db
      .selectFrom('CashFlow')
      .select((eb) => eb.fn.countAll<number>().as('total'))
      .where('user_id', '=', filter.userId)
      .where('cycle_id', '=', filter.cycle_id)
      .where('type', '=', filter.type)
      .executeTakeFirstOrThrow();
    return Number(total);
  }
}
