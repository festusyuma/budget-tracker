import { BackendApp } from '../schema/app';

export const income = BackendApp.C.income;

export const createIncome = income.R.default.POST;
export type createIncome = typeof createIncome._schema;

export const updateIncome = income.R.default.PATCH;
export type updateIncome = typeof updateIncome._schema;

export const deleteIncome = income.R.$income_id.DELETE;
export type deleteIncome = typeof deleteIncome._schema;
