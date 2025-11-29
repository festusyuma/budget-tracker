import { Env, ParsedEnv } from '@app/env';
import { Inject, Injectable } from '@nestjs/common';
import { type TypeOf, z } from 'zod';

export const EnvSchema = z.object({
  REGION: z.string(),
  ENVIRONMENT: z.string(),
  DATABASE_URL: z.string(),
  AUTH_CLIENT_ID: z.string(),
  AUTH_ID: z.string(),
  AUTH_CLIENT_SECRET: z.string(),
  STORAGE_NAME: z.string(),
  STORAGE_DOMAIN: z.string(),
  GEMINI_KEY: z.string(),
  // CACHE_TABLE_NAME: z.string(),
  // CACHE_DEFAULT_TTL: z.coerce.number().optional(),
  // CDN_DOMAIN: z.string(),
  // STORAGE_CDN_LINK: z.string().optional(),
  // STORAGE_LOG_TABLE: z.string(),
  // EVENT_TOPIC: z.string(),
});

type EnvType = TypeOf<typeof EnvSchema>;

@Injectable()
export class EnvService extends Env<EnvType> {
  constructor(@Inject(ParsedEnv) secrets: EnvType) {
    super(secrets);
  }
}
