import { AuthGuard, Username } from '@app/auth';
import type { Body, Params, Query, Response } from '@fy-tools/rpc-server';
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
  ): Promise<Response<createCycle>> {
    const profile = await this.profileService.getUser(email);
    await this.service.create(profile.id, body);
    return { success: true };
  }

  @getCycles.Handler
  async list(
    @Username() email: string,
    @getCycles.Query() query: Query<getCycles>
  ): Promise<Response<getCycles>> {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.list(profile.id, query);
    return { success: true, data };
  }

  @getCurrentCycle.Handler
  async current(@Username() email: string): Promise<Response<getCurrentCycle>> {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.getCurrent(profile.id);
    return { success: true, data };
  }

  @getCycle.Handler
  async get(
    @Username() email: string,
    @getCycle.Param() params: Params<getCycle>
  ): Promise<Response<getCycle>> {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.get(profile.id, params);
    return { success: true, data };
  }

  @endCycle.Handler
  async end(
    @Username() email: string,
    @endCycle.Param() params: Params<endCycle>,
    @endCycle.Body() body: Body<endCycle>
  ): Promise<Response<endCycle>> {
    const profile = await this.profileService.getUser(email);
    await this.service.end(profile.id, params, body);
    return { success: true };
  }
}
