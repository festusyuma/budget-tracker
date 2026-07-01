import { BackendApp } from '../schema/app';

export const recurring = BackendApp.C.recurring;

export const updateRecurring = recurring.R.default.PATCH;
export type updateRecurring = typeof updateRecurring._schema;

export const getRecurrings = recurring.R.default.GET;
export type getRecurrings = typeof getRecurrings._schema;
