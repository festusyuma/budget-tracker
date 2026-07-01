import { AuthGuard, Username } from '@app/auth';
import type { Body, Query } from '@fy-tools/rpc-server';
import { UseGuards } from '@nestjs/common';

import { ProfileService } from '../profile/profile.service';
import { CashFlowService } from './cashflow.service';
import {
  cashFlow,
  createCashFlow,
  createCashFlowFromReceipt,
  getCashFlows,
  initCashFlowReceipt,
  updateCashFlow,
} from './types';

@cashFlow.Controller
@UseGuards(AuthGuard)
export class CashFlowController {
  constructor(
    private service: CashFlowService,
    private profileService: ProfileService
  ) {}

  @createCashFlow.Handler
  async create(
    @Username() email: string,
    @createCashFlow.Body() body: Body<createCashFlow>
  ) {
    const profile = await this.profileService.getUser(email);
    await this.service.create(profile.id, body);
  }

  @updateCashFlow.Handler
  async update(
    @Username() email: string,
    @updateCashFlow.Body() body: Body<updateCashFlow>
  ) {
    const profile = await this.profileService.getUser(email);
    await this.service.update(profile.id, body);
  }

  @getCashFlows.Handler
  async list(
    @Username() email: string,
    @getCashFlows.Query() query: Query<getCashFlows>
  ) {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.list(profile.id, query);
    return { data };
  }

  @initCashFlowReceipt.Handler
  async initReceipt(
    @Username() email: string,
    @initCashFlowReceipt.Body() body: Body<initCashFlowReceipt>
  ) {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.initReceipt(profile.id, body);
    return { data };
  }

  @createCashFlowFromReceipt.Handler
  async createFromReceipt(
    @Username() email: string,
    @createCashFlowFromReceipt.Body() body: Body<createCashFlowFromReceipt>
  ) {
    const profile = await this.profileService.getUser(email);
    await this.service.createFromReceipt(profile.id, body);
  }
}
