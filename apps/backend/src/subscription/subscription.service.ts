import { Body, Params, Query } from '@fy-tools/rpc-server';
import { Injectable } from '@nestjs/common';

import { SubscriptionRepo } from './subscription.repo';
import {
  createSubscription,
  deleteSubscription,
  getSubscriptions,
  updateSubscription,
} from './types';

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

  async update(payload: Body<updateSubscription>) {
    await this.repo.updateById(payload.id, {
      ...payload,
      amount: payload.amount.toString(),
    });
  }

  async list(query: Query<getSubscriptions>) {
    return this.repo.list({
      category: query.category,
      frequency: query.frequency,
    });
  }

  async remove(params: Params<deleteSubscription>) {
    await this.repo.deleteById(params.subscription_id);
  }
}
