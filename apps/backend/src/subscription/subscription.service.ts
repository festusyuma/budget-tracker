import { Body } from '@fy-tools/rpc-server';
import { Injectable } from '@nestjs/common';

import { SubscriptionRepo } from './subscription.repo';
import { createSubscription } from './types';

@Injectable()
export class SubscriptionService {
  constructor(private repo: SubscriptionRepo) {}

  async create(userId: string, payload: Body<createSubscription>) {
    const nextDate = payload.start_date;

    await this.repo.create(
      Object.assign({}, payload, {
        next_date: nextDate,
        amount: payload.amount.toString(),
      })
    );
  }
}
