import { Injectable } from '@nestjs/common';
import { Insertable } from 'kysely';

import { DbService } from '../db/db.service';
import type { BudgetPeriod } from '../db/types';

@Injectable()
export class BudgetPeriodRepo {
  constructor(private db: DbService) {}

  create(data: Insertable<BudgetPeriod>) {
    return this.db
      .insertInto('BudgetPeriod')
      .values(data)
      .returningAll()
      .executeTakeFirstOrThrow();
  }

  list() {
    return this.db
      .selectFrom('BudgetPeriod')
      .selectAll()
      .orderBy('start_date', 'desc')
      .execute();
  }

  deleteById(id: string) {
    return this.db
      .deleteFrom('BudgetPeriod')
      .where('id', '=', id)
      .executeTakeFirst();
  }

  getById(id: string) {
    return this.db
      .selectFrom('BudgetPeriod')
      .selectAll()
      .where('id', '=', id)
      .executeTakeFirst();
  }

  getIncomes(id: string) {
    return this.db
      .selectFrom('Income')
      .selectAll()
      .where('budget_period_id', '=', id)
      .orderBy('paid_date', 'desc')
      .execute();
  }

  getExpenses(id: string) {
    return this.db
      .selectFrom('Expense')
      .selectAll()
      .where('budget_period_id', '=', id)
      .orderBy('paid_date', 'desc')
      .execute();
  }

  history(range: { start_date: Date; end_date: Date }) {
    return this.db
      .selectFrom('BudgetPeriod')
      .selectAll()
      .where('start_date', '>=', range.start_date)
      .where('end_date', '<=', range.end_date)
      .orderBy('start_date', 'desc')
      .execute();
  }
}
