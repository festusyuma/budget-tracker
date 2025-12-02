import { Injectable } from '@nestjs/common';
import { Insertable } from 'kysely';
import { jsonObjectFrom } from 'kysely/helpers/postgres';
import { DateTime } from 'luxon';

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
      .onConflict((cb) => cb.columns(['start_date', 'end_date']).doNothing())
      .executeTakeFirstOrThrow();
  }

  list() {
    const today = DateTime.now().startOf('day').toJSDate();

    return this.db
      .selectFrom('BudgetPeriod')
      .selectAll()
      .where((wb) =>
        wb.and([wb('start_date', '<=', today), wb('end_date', '>=', today)])
      )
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
      .selectFrom('Expense as e')
      .selectAll('e')
      .where('e.budget_period_id', '=', id)
      .orderBy('e.paid_date', 'desc')
      .select((sb) => [
        jsonObjectFrom(
          sb
            .selectFrom('Subscription as s')
            .select(['s.frequency', 's.logo', 's.id'])
            .whereRef('s.id', '=', 'e.subscription_id')
        ).as('subscription'),
      ])
      .execute();
  }

  getSubscriptionsDueInRange(range: { start_date: Date; end_date: Date }) {
    return this.db
      .selectFrom('Subscription')
      .selectAll()
      .where('next_date', '>=', range.start_date)
      .where('next_date', '<=', range.end_date)
      .orderBy('next_date', 'asc')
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
