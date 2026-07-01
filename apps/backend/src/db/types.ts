import type { ColumnType } from 'kysely';
export type Generated<T> = T extends ColumnType<infer S, infer I, infer U>
  ? ColumnType<S, I | undefined, U>
  : ColumnType<T, T | undefined, T>;
export type Timestamp = ColumnType<Date, Date | string, Date | string>;

import type { CashFlowType, Frequency,StatusEnum } from './enums';

export type CashFlow = {
  id: Generated<string>;
  user_id: string;
  name: string;
  category: string;
  amount: string;
  cycle_id: string;
  receipt_url: string | null;
  recurring_id: string | null;
  paid_date: Timestamp | null;
  type: CashFlowType;
  created_at: Generated<Timestamp>;
  updated_at: Generated<Timestamp>;
  status: Generated<StatusEnum>;
};
export type Category = {
  id: Generated<string>;
  name: string;
  created_at: Generated<Timestamp>;
  updated_at: Generated<Timestamp>;
};
export type Cycle = {
  id: Generated<string>;
  user_id: string;
  name: string | null;
  start_date: Timestamp;
  end_date: Timestamp;
  frequency: Frequency;
  created_at: Generated<Timestamp>;
  updated_at: Generated<Timestamp>;
};
export type Recurring = {
  id: Generated<string>;
  user_id: string;
  frequency: Frequency;
  start_date: Timestamp;
  next_date: Timestamp;
  created_at: Generated<Timestamp>;
  updated_at: Generated<Timestamp>;
};
export type User = {
  id: Generated<string>;
  email: string;
  phone_number: string | null;
  first_name: string;
  last_name: string;
  created_at: Generated<Timestamp>;
  updated_at: Generated<Timestamp>;
};
export type DB = {
  CashFlow: CashFlow;
  Category: Category;
  Cycle: Cycle;
  Recurring: Recurring;
  User: User;
};
