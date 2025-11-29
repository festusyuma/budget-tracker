import { BackendApp } from '../schema/app';

export const income = BackendApp.C.INCOME;

export const createIncome = income.R.$post_DEFAULT;
export type createIncome = typeof createIncome._schema;

export const updateIncome = income.R.$patch_DEFAULT;
export type updateIncome = typeof updateIncome._schema;

export const deleteIncome = income.R['$delete_:INCOME_ID'];
export type deleteIncome = typeof deleteIncome._schema;
