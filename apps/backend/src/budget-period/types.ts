import { BackendApp } from '../schema/app';

export const budgetPeriod = BackendApp.C.BUDGET__PERIOD;

export const createBudgetPeriod = budgetPeriod.R.$post_DEFAULT;
export type createBudgetPeriod = typeof createBudgetPeriod._schema;

export const getBudgetPeriods = budgetPeriod.R.$get_DEFAULT;
export type getBudgetPeriods = typeof getBudgetPeriods._schema;

export const getBudgetPeriod = budgetPeriod.R['$get_:BUDGET_PERIOD_ID'];
export type getBudgetPeriod = typeof getBudgetPeriod._schema;

export const deleteBudgetPeriod = budgetPeriod.R['$delete_:BUDGET_PERIOD_ID'];
export type deleteBudgetPeriod = typeof deleteBudgetPeriod._schema;

export const getBudgetPeriodHistory = budgetPeriod.R.$get_HISTORY;
export type getBudgetPeriodHistory = typeof getBudgetPeriodHistory._schema;

export const createBudgetPeriodReceipt =
  budgetPeriod.R['$post_:BUDGET_PERIOD_ID___RECEIPT'];
export type createBudgetPeriodReceipt =
  typeof createBudgetPeriodReceipt._schema;
