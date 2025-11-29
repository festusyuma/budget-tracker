import { AuthMiddleware } from '@app/auth';
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { AppController } from './app.controller';
import { BudgetPeriodModule } from './budget-period/budget-period.module';
import { CustomAuthModule } from './custom-auth/custom-auth.module';
import { DbModule } from './db/db.module';
import { ExpenseModule } from './expense/expense.module';
import { IncomeModule } from './income/income.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { UserModule } from './user/user.module';
import { UtilModule } from './util/util.module';

@Module({
  controllers: [AppController],
  imports: [
    UtilModule,
    DbModule,
    CustomAuthModule,
    UserModule,
    SubscriptionModule,
    BudgetPeriodModule,
    IncomeModule,
    ExpenseModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      // .exclude('/auth/custom/*authPath')
      .exclude('/auth/custom/login')
      .forRoutes('*path');
  }
}
