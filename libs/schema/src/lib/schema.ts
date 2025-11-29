import { Schema as AuthSchema } from '@app/auth/schema';
import { Schema as FileSchema } from '@app/file/schema';
import { App, Controller, HttpMethod, Route } from '@fy-tools/rpc-server';
import { type } from 'arktype';

import { BooleanType, DateType, UrlType } from './utils.js';

export const SubscriptionFrequencyType = type(
  '"daily" | "bi-weekly" | "monthly" | "monthly" | "quarterly" | "semi-annual" | "annually"'
);

export const SubscriptionType = type({
  id: 'string',
  name: 'string',
  amount: 'number',
  frequency: SubscriptionFrequencyType,
  start_date: DateType,
  next_date: DateType,
  category: 'string',
  'logo?': 'string',
});

export const BudgetPeriodType = type({
  id: 'string',
  start_date: DateType,
  end_date: DateType,
  name: 'string',
});

export const IncomeType = type({
  id: 'string',
  name: 'string',
  category: 'string',
  amount: 'number',
  paid_date: DateType,
  budget_period_id: 'string',
});

export const ExpenseType = type({
  id: 'string',
  name: 'string',
  category: 'string',
  amount: 'number',
  budget_period_id: 'string',
  'receipt_url?': UrlType,
  'due_date?': DateType,
  'paid_date?': DateType,
  'subscription?:': SubscriptionType,
});

export const Schema = new App()
  .controller(AuthSchema)
  .controller(FileSchema)
  .controller(
    new Controller('subscriptions')
      .route(
        new Route('', HttpMethod.POST)
          .body(SubscriptionType.omit('next_date', 'id'))
          .authorized()
      )
      .route(
        new Route('', HttpMethod.PATCH).body(SubscriptionType).authorized()
      )
      .route(
        new Route('', HttpMethod.GET)
          .query(
            type({
              'category?': 'string',
              'frequency?': SubscriptionFrequencyType,
            })
          )
          .response(type({ data: SubscriptionType.array() }))
          .authorized()
      )
      .route(
        new Route(':subscription_id', HttpMethod.DELETE)
          .params(type({ subscription_id: 'string' }))
          .authorized()
      )
  )
  .controller(
    new Controller('budget-period')
      .route(
        new Route('', HttpMethod.POST)
          .body(
            BudgetPeriodType.omit('id').merge({
              'with_subscriptions?': BooleanType,
            })
          )
          .authorized()
      )
      .route(
        new Route('', HttpMethod.GET)
          .response(type({ data: BudgetPeriodType.array() }))
          .authorized()
      )
      .route(
        new Route(':budget_period_id', HttpMethod.GET)
          .params(type({ budget_period_id: 'string' }))
          .response(
            type({
              data: BudgetPeriodType.merge({
                income: IncomeType.array(),
                expenses: ExpenseType.array(),
              }),
            })
          )
          .authorized()
      )
      .route(
        new Route(':budget_period_id', HttpMethod.DELETE)
          .params(type({ budget_period_id: 'string' }))
          .authorized()
      )
      .route(
        new Route(':budget_period_id/receipt', HttpMethod.POST)
          .params(type({ budget_period_id: 'string' }))
          .body(type({ receipt_url: UrlType }))
          .authorized()
      )
      .route(
        new Route('history', HttpMethod.GET)
          .query(type({ start_date: DateType, end_date: DateType }))
          .response(type({ data: BudgetPeriodType.array() }))
          .authorized()
      )
  )
  .controller(
    new Controller('income')
      .route(
        new Route('', HttpMethod.POST).body(IncomeType.omit('id')).authorized()
      )
      .route(new Route('', HttpMethod.PATCH).body(IncomeType).authorized())
      .route(
        new Route(':income_id', HttpMethod.DELETE)
          .params(type({ income_id: 'string' }))
          .authorized()
      )
  )
  .controller(
    new Controller('expense')
      .route(
        new Route('', HttpMethod.POST)
          .body(
            ExpenseType.omit('id', 'subscription?:').merge({
              'subscription_id?': 'string',
            })
          )
          .authorized()
      )
      .route(
        new Route('', HttpMethod.PATCH)
          .body(
            ExpenseType.omit('subscription?:').merge({
              'subscription_id?': 'string',
            })
          )
          .authorized()
      )
      .route(
        new Route(':expense_id', HttpMethod.DELETE)
          .params(type({ expense_id: 'string' }))
          .authorized()
      )
  )
  .controller(
    new Controller('auth/custom')
      .route(
        new Route('create-user', HttpMethod.POST)
          .body(
            type({
              email: 'string.email',
              password: 'string',
            })
          )
          .response(type({ hello: 'string' }))
      )
      .route(
        new Route('login', HttpMethod.POST)
          .body(
            type({
              email: 'string.email',
              password: 'string',
            })
          )
          .response(
            type({
              nextStep: 'string',
              authToken: {
                access: 'string',
                refresh: 'string',
                expiresIn: 'number',
              },
            })
          )
      )
  )
  .error(400, type({ message: type('string').array() }))
  .error('default', type({ message: 'string' }));

export type Schema = typeof Schema;
