import { ConfigurableModuleBuilder } from '@nestjs/common';

import { AuthConfigType } from './types';

export const {
  ConfigurableModuleClass,
  MODULE_OPTIONS_TOKEN,
  ASYNC_OPTIONS_TYPE,
  OPTIONS_TYPE,
} = new ConfigurableModuleBuilder<AuthConfigType>().build();
