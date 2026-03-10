import { Inject, Injectable } from '@nestjs/common';

import { MODULE_OPTIONS_TOKEN } from '../email.definition';
import type { EmailModuleConfig } from '../types';

@Injectable()
export class EmailConfig {
  templates: EmailModuleConfig['templates'];

  constructor(@Inject(MODULE_OPTIONS_TOKEN) config: EmailModuleConfig) {
    this.templates = config.templates;
  }
}
