import { Injectable } from '@nestjs/common';
import { Insertable, Updateable } from 'kysely';

import { DbService } from '../db/db.service';
import type { Income } from '../db/types';

@Injectable()
export class IncomeRepo {
  constructor(private db: DbService) {}

  create(data: Insertable<Income>) {
    return this.db
      .insertInto('Income')
      .values(data)
      .executeTakeFirstOrThrow();
  }

  updateById(id: string, data: Updateable<Income>) {
    return this.db
      .updateTable('Income')
      .set(data)
      .where('id', '=', id)
      .executeTakeFirst();
  }

  deleteById(id: string) {
    return this.db.deleteFrom('Income').where('id', '=', id).executeTakeFirst();
  }
}
