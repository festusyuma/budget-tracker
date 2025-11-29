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
  created_at: Generated<Timestamp>;
  updated_at: Generated<Timestamp>;
};
export type Expense = {
  id: Generated<string>;
  name: string;
  category: string;
  amount: string;
  budget_period_id: string;
  receipt_url: string | null;
  subscription_id: string | null;
  due_date: Timestamp | null;
  paid_date: Timestamp | null;
  created_at: Generated<Timestamp>;
  updated_at: Generated<Timestamp>;
};
export type Income = {
  id: Generated<string>;
  name: string;
  category: string;
  amount: string;
  budget_period_id: string;
  paid_date: Timestamp;
  created_at: Generated<Timestamp>;
  updated_at: Generated<Timestamp>;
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
  created_at: Generated<Timestamp>;
  updated_at: Generated<Timestamp>;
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
  Expense: Expense;
  Income: Income;
  Subscription: Subscription;
  User: User;
};
