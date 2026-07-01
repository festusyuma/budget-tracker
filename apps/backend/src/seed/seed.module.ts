import { Module } from '@nestjs/common';

import { DbModule } from '../db/db.module';
import { UtilModule } from '../util/util.module';
import { CategorySeed } from './category.seed';

@Module({
  imports: [DbModule, UtilModule],
  providers: [CategorySeed],
})
export class SeedModule {}
