import { Body, Params, Query } from '@fy-tools/rpc-server';

import { SubscriptionService } from './subscription.service';
import {
  createSubscription,
  deleteSubscription,
  getSubscriptions,
  subscription,
  updateSubscription,
} from './types';

@subscription.Controller
export class SubscriptionController {
  constructor(private service: SubscriptionService) {}

  @createSubscription.Handler
  async create(@createSubscription.Body() body: Body<createSubscription>) {
    await this.service.create('', body);
  }

  @updateSubscription.Handler
  async update(@updateSubscription.Body() body: Body<updateSubscription>) {
    await this.service.update(body);
  }

  @getSubscriptions.Handler
  async list(@getSubscriptions.Query() query: Query<getSubscriptions>) {
    const data = await this.service.list(query);
    return { data };
  }

  @deleteSubscription.Handler
  async remove(@deleteSubscription.Param() params: Params<deleteSubscription>) {
    await this.service.remove(params);
  }
}
