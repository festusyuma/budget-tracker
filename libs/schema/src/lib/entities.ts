import { type } from 'arktype';

import { DateType } from './utils.js';

export const FrequencyType = type(
  '"daily" | "bi-weekly" | "weekly" | "monthly" | "quarterly"'
);

export type FrequencyType = typeof FrequencyType.infer;

export const CashFlowType = type('"income" | "expense"');
export type CashFlowType = typeof CashFlowType.infer;

export const Reoccurring = type({
  id: 'string',
  frequency: FrequencyType,
  start_date: DateType,
  next_date: DateType,
});

export type Reoccurring = typeof Reoccurring.infer;

export const CashFlow = type({
  id: 'string',
  name: 'string',
  category: 'string',
  amount: 'number',
  paid_date: DateType,
  type: CashFlowType,
  cycle_id: 'string',
}).merge(
  type.or(
    type({ reoccurring: 'false' }),
    type({ reoccurring: 'true', frequency: FrequencyType })
  )
);

export type CashFlow = typeof CashFlow.infer;

export const Cycle = type({
  id: 'string',
  'name?': 'string',
  startDate: DateType,
  endType: DateType,
  frequency: FrequencyType,
});

export type Cycle = typeof Cycle.infer;

export const DefaultResponse = type({ success: type('boolean') });

export const Profile = type({
  email: 'string',
  first_name: 'string',
  last_name: 'string',
});

export type Profile = typeof Profile.infer;
