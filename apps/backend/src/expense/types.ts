import { BackendApp } from '../schema/app';

export const expense = BackendApp.C.EXPENSE;

export const createExpense = expense.R.$post_DEFAULT;
export type createExpense = typeof createExpense._schema;

export const updateExpense = expense.R.$patch_DEFAULT;
export type updateExpense = typeof updateExpense._schema;

export const deleteExpense = expense.R['$delete_:EXPENSE_ID'];
export type deleteExpense = typeof deleteExpense._schema;
