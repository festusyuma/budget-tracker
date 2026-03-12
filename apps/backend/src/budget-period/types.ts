import { BackendApp } from '../schema/app';

export const budgetPeriod = BackendApp.C.budget__period;

export const createBudgetPeriod = budgetPeriod.R.post_default;
export type createBudgetPeriod = typeof createBudgetPeriod._schema;

export const getBudgetPeriods = budgetPeriod.R.get_default;
export type getBudgetPeriods = typeof getBudgetPeriods._schema;

export const getBudgetPeriod = budgetPeriod.R.get_$budget_period_id;
export type getBudgetPeriod = typeof getBudgetPeriod._schema;

export const deleteBudgetPeriod = budgetPeriod.R.delete_$budget_period_id;
export type deleteBudgetPeriod = typeof deleteBudgetPeriod._schema;

export const getBudgetPeriodHistory = budgetPeriod.R.get_history;
export type getBudgetPeriodHistory = typeof getBudgetPeriodHistory._schema;

export const createBudgetPeriodReceipt =
  budgetPeriod.R.post_$budget_period_id___receipt;
export type createBudgetPeriodReceipt =
  typeof createBudgetPeriodReceipt._schema;
