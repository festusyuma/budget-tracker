import { Module } from '@nestjs/common';

import { IncomeController } from './income.controller';
import { IncomeRepo } from './income.repo';
import { IncomeService } from './income.service';

@Module({
  controllers: [IncomeController],
  providers: [IncomeService, IncomeRepo],
})
export class IncomeModule {}
