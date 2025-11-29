import { BackendApp } from '../schema/app';

export const expense = BackendApp.C.EXPENSE;

export const createExpense = expense.R.$post_DEFAULT;
export type createExpense = typeof createExpense._schema;

export const updateExpense = expense.R.$patch_DEFAULT;
export type updateExpense = typeof updateExpense._schema;

export const deleteExpense = expense.R['$delete_:EXPENSE_ID'];
export type deleteExpense = typeof deleteExpense._schema;

export type ParsedReceiptExpense = {
  /**
   * Name of item
   * */
  name: string;
  /**
   * Category of item, e.g utility, food, e.t.c
   * */
  category: string;
  /**
   * Amount of item
   * */
  amount: number;
  /**
   *  Date due for invoices or subscriptions
   * */
  due_date?: Date;
  /**
   * Date of item paid if regular receipt
   * */
  paid_date?: Date;
};
