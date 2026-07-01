import { type } from 'arktype';

import { DateType } from './utils.js';

export const FrequencyType = type(
  '"daily" | "biweekly" | "weekly" | "monthly"'
);

export type FrequencyType = typeof FrequencyType.infer;

export const CashFlowType = type('"income" | "expense"');
export type CashFlowType = typeof CashFlowType.infer;

export const Recurring = type({
  id: 'string',
  frequency: FrequencyType,
  start_date: DateType,
  next_date: DateType,
});

export type Recurring = typeof Recurring.infer;

export const CashFlow = type({
  id: 'string',
  name: 'string',
  category: 'string',
  amount: 'number',
  paid_date: DateType,
  type: CashFlowType,
  cycle_id: 'string',
  'receipt_url?': 'string | null',
  'status?': '"pending" | "completed"',
}).merge(
  type.or(
    type({ 'recurring?': 'false' }),
    type({ recurring: 'true', frequency: FrequencyType })
  )
);

export type CashFlow = typeof CashFlow.infer;

export const Cycle = type({
  id: 'string',
  'name?': 'string | null',
  start_date: DateType,
  end_date: DateType,
  frequency: FrequencyType,
});

export type Cycle = typeof Cycle.infer;

export const Category = type({
  id: 'string',
  name: 'string',
});

export type Category = typeof Category.infer;

export const DefaultResponse = type({ success: type('boolean') });

export const Profile = type({
  email: 'string',
  'phone_number?': 'string',
  first_name: 'string',
  last_name: 'string',
});

export type Profile = typeof Profile.infer;
