import { Injectable } from '@nestjs/common';

import { DbService } from '../db/db.service';

const Categories = [
  'housing',
  'utilities',
  'transportation',
  'groceries',
  'healthcare',
  'insurance',
  'dining out',
  'entertainment',
  'subscriptions',
  'shopping',
  'travel',
  'investments',
  'retirement',
  'emergency',
  'debt paydown',
];

@Injectable()
export class CategorySeed {
  constructor(private db: DbService) {}

  async saveCategories() {
    try {
      await this.db
        .insertInto('Category')
        .values(Categories.map((category) => ({ name: category })))
        .onConflict((cb) => cb.column('name').doNothing())
        .execute();
    } catch (e) {
      console.log('unable to seed categories :: ', e);
    }
  }
}
