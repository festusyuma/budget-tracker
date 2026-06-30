import { BackendApp } from '../schema/app';

export const expense = BackendApp.C.expense;

export const createExpense = expense.R.default.POST;
export type createExpense = typeof createExpense._schema;

export const updateExpense = expense.R.default.PATCH;
export type updateExpense = typeof updateExpense._schema;

export const deleteExpense = expense.R.$expense_id.DELETE;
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
