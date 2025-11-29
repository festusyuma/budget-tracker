import { ConfigurableModuleBuilder } from '@nestjs/common';
import { ZodObject, ZodRawShape } from 'zod';

export type ModuleProps = {
  secretNames?: (string | undefined)[];
  schema: ZodObject<ZodRawShape>;
};

export const ParsedEnv = Symbol('ParsedEnv');

export const {
  ConfigurableModuleClass,
  MODULE_OPTIONS_TOKEN,
  ASYNC_OPTIONS_TYPE,
  OPTIONS_TYPE,
} = new ConfigurableModuleBuilder<ModuleProps>().build();
