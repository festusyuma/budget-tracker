import { Injectable } from '@nestjs/common';
import {
  Insertable,
  OperandValueExpressionOrList,
  ReferenceExpression,
} from 'kysely';

import { DbService } from '../db/db.service';
import { DB } from '../db/types';

@Injectable()
export class ProfileRepo {
  constructor(private db: DbService) {}

  findByIdentifier<
    TK extends ReferenceExpression<DB, 'User'>,
    T extends OperandValueExpressionOrList<DB, 'User', TK>
  >(field: TK, val: T) {
    const q = this.db.selectFrom('User').where(field, '=', val).selectAll();
    return q.executeTakeFirst();
  }

  create(payload: Insertable<DB['User']>) {
    return this.db
      .insertInto('User')
      .values(payload)
      .returning('id')
      .executeTakeFirstOrThrow();
  }
}
