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

  attachAllSubscriptions(budget_period_id: string) {
    // Insert join rows for all subscriptions for this budget period
    return this.db
      .insertInto('BudgetPeriodSubscription')
      .columns(['subscription_id', 'budget_period_id'])
      .expression((eb) =>
        eb
          .selectFrom('Subscription')
          .select((eb2) => [
            eb2.ref('Subscription.id').as('subscription_id'),
            eb2.val(budget_period_id).as('budget_period_id'),
          ])
      )
      .execute();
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

  getSubscriptions(id: string) {
    return this.db
      .selectFrom('BudgetPeriodSubscription as bps')
      .innerJoin('Subscription as s', 's.id', 'bps.subscription_id')
      .selectAll('s')
      .where('bps.budget_period_id', '=', id)
      .orderBy('s.name', 'asc')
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
