import { Injectable } from '@nestjs/common';

import { CategoryRepo } from './category.repo';

@Injectable()
export class CategoryService {
  constructor(private repo: CategoryRepo) {}

  list() {
    return this.repo.list();
  }

  async listNames() {
    const rows = await this.repo.listNames();
    return rows.map((r) => r.name);
  }

  upsert(name: string) {
    return this.repo.upsert(name);
  }
}
