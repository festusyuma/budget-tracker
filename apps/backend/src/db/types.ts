import type { ColumnType } from 'kysely';
export type Generated<T> = T extends ColumnType<infer S, infer I, infer U>
  ? ColumnType<S, I | undefined, U>
  : ColumnType<T, T | undefined, T>;
export type Timestamp = ColumnType<Date, Date | string, Date | string>;

export type BudgetPeriod = {
  id: Generated<string>;
  start_date: Timestamp;
  end_date: Timestamp;
  name: string;
};
export type BudgetPeriodSubscription = {
  subscription_id: string;
  budget_period_id: string;
};
export type Expense = {
  id: Generated<string>;
  name: string;
  category: string;
  amount: string;
  paid_date: Timestamp | null;
  budget_period_id: string;
};
export type Income = {
  id: Generated<string>;
  name: string;
  category: string;
  amount: string;
  paid_date: Timestamp;
  budget_period_id: string;
};
export type Subscription = {
  id: Generated<string>;
  name: string;
  logo: string | null;
  amount: string;
  frequency: string;
  start_date: Timestamp;
  next_date: Timestamp;
  category: string;
};
export type User = {
  id: Generated<string>;
  email: string;
  first_name: string;
  last_name: string;
  created_at: Generated<Timestamp>;
  updated_at: Generated<Timestamp>;
};
export type DB = {
  BudgetPeriod: BudgetPeriod;
  BudgetPeriodSubscription: BudgetPeriodSubscription;
  Expense: Expense;
  Income: Income;
  Subscription: Subscription;
  User: User;
};
