import { Schema } from '@app/schema';
import { App } from '@fy-tools/rpc-server-nestjs';
import { SchemaObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import type { Type } from 'arktype';

export const BackendApp = new App(Schema, {
  toJsonSchema: (schema: Type) => {
    try {
      return schema.toJsonSchema({
        fallback: {
          date: (ctx) => ({
            ...ctx.base,
            type: 'string',
            format: 'date-time',
            description: ctx.after
              ? `after ${ctx.after.toISOString()}`
              : 'anytime',
          }),
        },
      }) as SchemaObject;
    } catch (e) {
      console.log('json schema error :: ', e);
      return {} as SchemaObject;
    }
  },
});

export const customAuthController = BackendApp.C.AUTH___CUSTOM;

export const createUserRoute = customAuthController.R.$post_CREATE__USER;
export type createUserRoute = typeof createUserRoute._schema;

export const loginRoute = customAuthController.R.$post_LOGIN;
export type loginRoute = typeof loginRoute._schema;

export const airtimeRedeemedController = BackendApp.C.AIRTIME__REDEEMED;

export const getAirtimeRedeemedRoute = airtimeRedeemedController.R.$get_DEFAULT;
export type getAirtimeRedeemedRoute = typeof getAirtimeRedeemedRoute._schema;

export const getAirtimeRedeemedStatsRoute =
  airtimeRedeemedController.R.$get_STATS;
export type getAirtimeRedeemedStatsRoute =
  typeof getAirtimeRedeemedStatsRoute._schema;
