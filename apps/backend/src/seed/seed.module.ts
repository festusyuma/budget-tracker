import { Module } from '@nestjs/common';

import { DbModule } from '../db/db.module';
import { UtilModule } from '../util/util.module';

@Module({
  imports: [DbModule, UtilModule],
})
export class SeedModule {}
