import { Controller } from '@fy-tools/rpc-server-nestjs';
import { SchemaObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import { Type } from 'arktype';

import { Schema } from '../schema';

export const controller = new Controller(Schema, {
  toJsonSchema: (schema: Type) => schema.toJsonSchema() as SchemaObject,
});

export const loginRoute = controller.R.$post_LOGIN;
export type loginRoute = typeof loginRoute._schema;

export const createUserRoute = controller.R.$post_CREATE__USER;
export type createUserRoute = typeof createUserRoute._schema;

export const setPasswordRoute = controller.R.$post_SET__PASSWORD;
export type setPasswordRoute = typeof setPasswordRoute._schema;

export const refreshTokenRoute = controller.R.$post_REFRESH__TOKEN;
export type refreshTokenRoute = typeof refreshTokenRoute._schema;

export const verifyTokenRoute = controller.R.$get_VALIDATE__TOKEN;
export type verifyTokenRoute = typeof verifyTokenRoute._schema;

export const logoutRoute = controller.R.$post_LOGOUT;
export type logoutRoute = typeof logoutRoute._schema;

export const changePasswordRoute = controller.R.$patch_CHANGE__PASSWORD;
export type changePasswordRoute = typeof changePasswordRoute._schema;

export const forgotPasswordRoute = controller.R.$post_FORGOT__PASSWORD;
export type forgotPasswordRoute = typeof forgotPasswordRoute._schema;

export const resetPasswordRoute = controller.R.$patch_RESET__PASSWORD;
export type resetPasswordRoute = typeof resetPasswordRoute._schema;
