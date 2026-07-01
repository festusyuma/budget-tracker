import { AuthGuard, Username } from '@app/auth';
import type { Body, Params, Query } from '@fy-tools/rpc-server';
import { UseGuards } from '@nestjs/common';

import { ProfileService } from '../profile/profile.service';
import { CycleService } from './cycle.service';
import {
  createCycle,
  cycle,
  endCycle,
  getCurrentCycle,
  getCycle,
  getCycles,
} from './types';

@cycle.Controller
@UseGuards(AuthGuard)
export class CycleController {
  constructor(
    private service: CycleService,
    private profileService: ProfileService
  ) {}

  @createCycle.Handler
  async create(
    @Username() email: string,
    @createCycle.Body() body: Body<createCycle>
  ) {
    const profile = await this.profileService.getUser(email);
    await this.service.create(profile.id, body);
  }

  @getCycles.Handler
  async list(
    @Username() email: string,
    @getCycles.Query() query: Query<getCycles>
  ) {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.list(profile.id, query);
    return { data };
  }

  @getCurrentCycle.Handler
  async current(@Username() email: string) {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.getCurrent(profile.id);
    return { data };
  }

  @getCycle.Handler
  async get(
    @Username() email: string,
    @getCycle.Param() params: Params<getCycle>
  ) {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.get(profile.id, params);
    return { data };
  }

  @endCycle.Handler
  async end(
    @Username() email: string,
    @endCycle.Param() params: Params<endCycle>,
    @endCycle.Body() body: Body<endCycle>
  ) {
    const profile = await this.profileService.getUser(email);
    await this.service.end(profile.id, params, body);
  }
}
