import { App } from '@fy-tools/rpc-server-nestjs';
import type { SchemaObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import { Type } from 'arktype';

import { Schema } from '../schema';

export const app = new App(Schema, {
  toJsonSchema: (schema: Type) =>
    schema.toJsonSchema({
      fallback: {
        predicate(ctx) {
          return { ...ctx.base, type: 'string' };
        },
        morph(ctx) {
          return { ...ctx.base, ...ctx.out };
        },
        date: (ctx) => {
          return {
            code: 'date',
            type: 'string',
            format: 'date-time',
            description: ctx.after
              ? `after ${ctx.after.toISOString()}`
              : 'anytime',
          };
        },
      },
    }) as SchemaObject,
});

export const fileController = app.C.file;

export const initUploadRoute = fileController.R.post_init_upload;
export type initUploadRoute = typeof initUploadRoute._schema;

export const completeUploadRoute = fileController.R.patch_complete_upload;
export type completeUploadRoute = typeof completeUploadRoute._schema;

export const getUrlRoute = fileController.R.get_get_url;
export type getUrlRoute = typeof getUrlRoute._schema;
