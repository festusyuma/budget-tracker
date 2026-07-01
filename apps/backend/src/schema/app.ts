import { Schema as AuthSchema } from '@app/auth/schema';
import { Schema as FileSchema } from '@app/file/schema';
import { Schema } from '@app/schema';
import { App } from '@fy-tools/rpc-server-nestjs';
import type { Type } from 'arktype';

const CombinedSchema = Schema.app(AuthSchema).app(FileSchema);

export const BackendApp = new App(CombinedSchema, {
  toJsonSchema: (schema: Type) => {
    try {
      return schema.toJsonSchema({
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
      }) as object;
    } catch (e) {
      console.log('json schema error :: ', e);
      return {};
    }
  },
});
