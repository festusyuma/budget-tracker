import { Injectable } from '@nestjs/common';

import { DbService } from '../db/db.service';

@Injectable()
export class CategoryRepo {
  constructor(private db: DbService) {}

  list() {
    return this.db
      .selectFrom('Category')
      .selectAll()
      .orderBy('name', 'asc')
      .execute();
  }

  listNames() {
    return this.db
      .selectFrom('Category')
      .select('name')
      .execute();
  }

  upsert(name: string) {
    return this.db
      .insertInto('Category')
      .values({ name })
      .onConflict((cb) => cb.column('name').doNothing())
      .executeTakeFirst();
  }
}
