import { AuthGuard, Username } from '@app/auth';
import type { Body, Query, Response } from '@fy-tools/rpc-server';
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
  ): Promise<Response<createCashFlow>> {
    const profile = await this.profileService.getUser(email);
    await this.service.create(profile.id, body);
    return { success: true };
  }

  @updateCashFlow.Handler
  async update(
    @Username() email: string,
    @updateCashFlow.Body() body: Body<updateCashFlow>
  ): Promise<Response<updateCashFlow>> {
    const profile = await this.profileService.getUser(email);
    await this.service.update(profile.id, body);
    return { success: true };
  }

  @getCashFlows.Handler
  async list(
    @Username() email: string,
    @getCashFlows.Query() query: Query<getCashFlows>
  ): Promise<Response<getCashFlows>> {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.list(profile.id, query);
    return { success: true, data };
  }

  @initCashFlowReceipt.Handler
  async initReceipt(
    @Username() email: string,
    @initCashFlowReceipt.Body() body: Body<initCashFlowReceipt>
  ): Promise<Response<initCashFlowReceipt>> {
    const profile = await this.profileService.getUser(email);
    const data = await this.service.initReceipt(profile.id, body);
    return { success: true, data };
  }

  @createCashFlowFromReceipt.Handler
  async createFromReceipt(
    @Username() email: string,
    @createCashFlowFromReceipt.Body() body: Body<createCashFlowFromReceipt>
  ): Promise<Response<createCashFlowFromReceipt>> {
    const profile = await this.profileService.getUser(email);
    await this.service.createFromReceipt(profile.id, body);
    return { success: true };
  }
}
