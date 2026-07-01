import { BackendApp } from '../schema/app';

export const createUserRoute = BackendApp.C.auth.R.create_user.POST;
export type createUserRoute = typeof createUserRoute._schema;

export const loginRoute = BackendApp.C.auth.R.login.POST;
export type loginRoute = typeof loginRoute._schema;

export const profileController = BackendApp.C.profile;

export const getProfile = profileController.R.default.GET;
export type getProfile = typeof getProfile._schema;

export const updateProfile = profileController.R.default.PATCH;
export type updateProfile = typeof updateProfile._schema;
