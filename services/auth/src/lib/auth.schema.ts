import { App } from '@fy-tools/rpc-server-nestjs';
import { SchemaObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import { Type } from 'arktype';

import { Schema } from '../schema';

export const app = new App(Schema, {
  toJsonSchema: (schema: Type) => schema.toJsonSchema() as SchemaObject,
});

export const controller = app.C.auth;

export const loginRoute = controller.R.login.POST;
export type loginRoute = typeof loginRoute._schema;

export const createUserRoute = controller.R.create_user.POST;
export type createUserRoute = typeof createUserRoute._schema;

export const setPasswordRoute = controller.R.set_password.POST;
export type setPasswordRoute = typeof setPasswordRoute._schema;

export const refreshTokenRoute = controller.R.refresh_token.POST;
export type refreshTokenRoute = typeof refreshTokenRoute._schema;

export const verifyTokenRoute = controller.R.validate_token.GET;
export type verifyTokenRoute = typeof verifyTokenRoute._schema;

export const logoutRoute = controller.R.logout.POST;
export type logoutRoute = typeof logoutRoute._schema;

export const changePasswordRoute = controller.R.change_password.PATCH;
export type changePasswordRoute = typeof changePasswordRoute._schema;

export const forgotPasswordRoute = controller.R.forgot_password.POST;
export type forgotPasswordRoute = typeof forgotPasswordRoute._schema;

export const resetPasswordRoute = controller.R.reset_password.PATCH;
export type resetPasswordRoute = typeof resetPasswordRoute._schema;
