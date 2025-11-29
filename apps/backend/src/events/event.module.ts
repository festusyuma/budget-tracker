import { Module } from '@nestjs/common';

import { DbModule } from '../db/db.module';
import { UtilModule } from '../util/util.module';
import { EventController } from './event.controller';

@Module({
  controllers: [EventController],
  imports: [DbModule, UtilModule],
  providers: [],
})
export class EventModule {}
