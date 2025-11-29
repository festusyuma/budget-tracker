import { BackendApp } from '../schema/app';

export const createUserRoute = BackendApp.C.AUTH.R.$post_CREATE__USER;
export type createUserRoute = typeof createUserRoute._schema;

export const loginRoute = BackendApp.C.AUTH.R.$post_LOGIN;
export type loginRoute = typeof loginRoute._schema;

export const profileController = BackendApp.C.PROFILE;

export const getProfile = profileController.R.$get_DEFAULT;
export type getProfile = typeof getProfile._schema;
