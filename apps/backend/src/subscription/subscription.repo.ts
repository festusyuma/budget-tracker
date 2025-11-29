import { Injectable } from '@nestjs/common';
import { Insertable, Updateable } from 'kysely';

import { DbService } from '../db/db.service';
import type { Subscription } from '../db/types';

@Injectable()
export class SubscriptionRepo {
  constructor(private db: DbService) {}

  create(data: Insertable<Subscription>) {
    return this.db
      .insertInto('Subscription')
      .values(data)
      .executeTakeFirstOrThrow();
  }

  list(filter: { category?: string; frequency?: string }) {
    let qb = this.db
      .selectFrom('Subscription')
      .selectAll()
      .orderBy('name', 'asc');

    if (filter.category) qb = qb.where('category', '=', filter.category);
    if (filter.frequency) qb = qb.where('frequency', '=', filter.frequency);

    return qb.execute();
  }

  updateById(id: string, data: Updateable<Subscription>) {
    return this.db
      .updateTable('Subscription')
      .set(data)
      .where('id', '=', id)
      .executeTakeFirst();
  }

  deleteById(id: string) {
    return this.db
      .deleteFrom('Subscription')
      .where('id', '=', id)
      .executeTakeFirst();
  }
}
