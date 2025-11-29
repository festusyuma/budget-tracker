import { Injectable } from '@nestjs/common';
import { Insertable, Updateable } from 'kysely';

import { DbService } from '../db/db.service';
import type { Expense } from '../db/types';

@Injectable()
export class ExpenseRepo {
  constructor(private db: DbService) {}

  create(data: Insertable<Expense> | Array<Insertable<Expense>>) {
    return this.db
      .insertInto('Expense')
      .values(data)
      .onConflict((cb) =>
        cb.columns(['subscription_id', 'due_date']).doNothing()
      )
      .executeTakeFirstOrThrow();
  }

  updateById(id: string, data: Updateable<Expense>) {
    return this.db
      .updateTable('Expense')
      .set(data)
      .where('id', '=', id)
      .executeTakeFirst();
  }

  deleteById(id: string) {
    return this.db
      .deleteFrom('Expense')
      .where('id', '=', id)
      .executeTakeFirst();
  }
}
