import { BackendApp } from '../schema/app';

export const category = BackendApp.C.category;

export const getCategories = category.R.default.GET;
export type getCategories = typeof getCategories._schema;
