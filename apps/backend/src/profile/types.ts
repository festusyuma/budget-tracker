import { BackendApp } from '../schema/app';

export const createUserRoute = BackendApp.C.auth.R.post_create__user;
export type createUserRoute = typeof createUserRoute._schema;

export const loginRoute = BackendApp.C.auth.R.post_login;
export type loginRoute = typeof loginRoute._schema;

export const profileController = BackendApp.C.profile;

export const getProfile = profileController.R.get_default;
export type getProfile = typeof getProfile._schema;
