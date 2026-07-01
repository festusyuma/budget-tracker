import { AuthGuard, Username } from '@app/auth';
import type { Body, Query } from '@fy-tools/rpc-server';
import { UseGuards } from '@nestjs/common';

import { ProfileService } from '../profile/profile.service';
import { RecurringService } from './recurring.service';
import { getRecurrings, recurring, updateRecurring } from './types';

@recurring.Controller
@UseGuards(AuthGuard)
export class RecurringController {
  constructor(
    private service: RecurringService,
    private profileService: ProfileService
  ) {}

  @updateRecurring.Handler
  async update(
    @Username() email: string,
    @updateRecurring.Body() body: Body<updateRecurring>
  ) {
    const profile = await this.profileService.getUser(email);
    await this.service.update(profile.id, body);
  }

  @getRecurrings.Handler
  async list(
    @Username() email: string,
    @getRecurrings.Query() query: Query<getRecurrings>
  ) {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.list(profile.id, query);
    return { data };
  }
}
