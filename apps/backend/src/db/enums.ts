export const StatusEnum = {
  pending: 'pending',
  completed: 'completed',
} as const;
export type StatusEnum = (typeof StatusEnum)[keyof typeof StatusEnum];
export const CashFlowType = {
  income: 'income',
  expense: 'expense',
} as const;
export type CashFlowType = (typeof CashFlowType)[keyof typeof CashFlowType];
export const Frequency = {
  daily: 'daily',
  weekly: 'weekly',
  biweekly: 'biweekly',
  monthly: 'monthly',
} as const;
export type Frequency = (typeof Frequency)[keyof typeof Frequency];
