import { Injectable } from '@nestjs/common';
import {
  Insertable,
  OperandValueExpressionOrList,
  ReferenceExpression,
  Updateable,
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
    return this.db
      .selectFrom('User')
      .where(field, '=', val)
      .selectAll()
      .executeTakeFirst();
  }

  create<T>(payload: Insertable<DB['User']>, postCreate?: () => Promise<T>) {
    return this.db.transaction().execute(async (tx) => {
      await tx
        .insertInto('User')
        .values(payload)
        .returning('id')
        .executeTakeFirstOrThrow();

      return postCreate?.();
    });
  }

  updateByEmail(email: string, data: Updateable<DB['User']>) {
    return this.db
      .updateTable('User')
      .set(data)
      .where('email', '=', email)
      .executeTakeFirst();
  }
}
