import { ConfigurableModuleBuilder } from '@nestjs/common';

import type { EmailModuleConfig } from './types';

export const {
  ConfigurableModuleClass,
  MODULE_OPTIONS_TOKEN,
  ASYNC_OPTIONS_TYPE,
  OPTIONS_TYPE,
} = new ConfigurableModuleBuilder<EmailModuleConfig>().build();
