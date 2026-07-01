import { AuthGuard } from '@app/auth';
import type { Response } from '@fy-tools/rpc-server';
import { UseGuards } from '@nestjs/common';

import { CategoryService } from './category.service';
import { category, getCategories } from './types';

@category.Controller
@UseGuards(AuthGuard)
export class CategoryController {
  constructor(private service: CategoryService) {}

  @getCategories.Handler
  async list(): Promise<Response<getCategories>> {
    const data = await this.service.list();
    return { success: true, data };
  }
}
