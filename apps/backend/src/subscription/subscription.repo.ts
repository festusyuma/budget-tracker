import { Injectable } from '@nestjs/common';
import { Insertable } from 'kysely';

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
}
