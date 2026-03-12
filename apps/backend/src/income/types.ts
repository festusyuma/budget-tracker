import { BackendApp } from '../schema/app';

export const income = BackendApp.C.income;

export const createIncome = income.R.post_default;
export type createIncome = typeof createIncome._schema;

export const updateIncome = income.R.patch_default;
export type updateIncome = typeof updateIncome._schema;

export const deleteIncome = income.R.delete_$income_id;
export type deleteIncome = typeof deleteIncome._schema;
