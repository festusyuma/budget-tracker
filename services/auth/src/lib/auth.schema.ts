import { App } from '@fy-tools/rpc-server-nestjs';
import { SchemaObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import { Type } from 'arktype';

import { Schema } from '../schema';

export const app = new App(Schema, {
  toJsonSchema: (schema: Type) => schema.toJsonSchema() as SchemaObject,
});

export const controller = app.C.auth;

export const loginRoute = controller.R.post_login;
export type loginRoute = typeof loginRoute._schema;

export const createUserRoute = controller.R.post_create__user;
export type createUserRoute = typeof createUserRoute._schema;

export const setPasswordRoute = controller.R.post_set__password;
export type setPasswordRoute = typeof setPasswordRoute._schema;

export const refreshTokenRoute = controller.R.post_refresh__token;
export type refreshTokenRoute = typeof refreshTokenRoute._schema;

export const verifyTokenRoute = controller.R.get_validate__token;
export type verifyTokenRoute = typeof verifyTokenRoute._schema;

export const logoutRoute = controller.R.post_logout;
export type logoutRoute = typeof logoutRoute._schema;

export const changePasswordRoute = controller.R.patch_change__password;
export type changePasswordRoute = typeof changePasswordRoute._schema;

export const forgotPasswordRoute = controller.R.post_forgot__password;
export type forgotPasswordRoute = typeof forgotPasswordRoute._schema;

export const resetPasswordRoute = controller.R.patch_reset__password;
export type resetPasswordRoute = typeof resetPasswordRoute._schema;
