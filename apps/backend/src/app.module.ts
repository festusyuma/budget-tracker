import { AuthMiddleware } from '@app/auth';
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { AppController } from './app.controller';
import { CashFlowModule } from './cashflow/cashflow.module';
import { CategoryModule } from './category/category.module';
import { CycleModule } from './cycle/cycle.module';
import { DbModule } from './db/db.module';
import { ProfileModule } from './profile/profile.module';
import { RecurringModule } from './recurring/recurring.module';
import { UtilModule } from './util/util.module';

@Module({
  controllers: [AppController],
  imports: [
    DbModule,
    ProfileModule,
    UtilModule,
    RecurringModule,
    CycleModule,
    CashFlowModule,
    CategoryModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .exclude('/auth/custom/login')
      .forRoutes('*path');
  }
}
