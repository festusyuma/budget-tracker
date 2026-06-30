import { BackendApp } from '../schema/app';

export const budgetPeriod = BackendApp.C.budget_period;

export const createBudgetPeriod = budgetPeriod.R.default.POST;
export type createBudgetPeriod = typeof createBudgetPeriod._schema;

export const getBudgetPeriods = budgetPeriod.R.default.GET;
export type getBudgetPeriods = typeof getBudgetPeriods._schema;

export const getBudgetPeriod = budgetPeriod.R.$budget_period_id.GET;
export type getBudgetPeriod = typeof getBudgetPeriod._schema;

export const deleteBudgetPeriod = budgetPeriod.R.$budget_period_id.DELETE;
export type deleteBudgetPeriod = typeof deleteBudgetPeriod._schema;

export const getBudgetPeriodHistory = budgetPeriod.R.history.GET;
export type getBudgetPeriodHistory = typeof getBudgetPeriodHistory._schema;

export const createBudgetPeriodReceipt =
  budgetPeriod.R.$budget_period_id.receipt.POST;

export type createBudgetPeriodReceipt =
  typeof createBudgetPeriodReceipt._schema;
