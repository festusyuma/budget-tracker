import { Body } from '@fy-tools/rpc-server';

import { SubscriptionService } from './subscription.service';
import { createSubscription, subscription } from './types';

@subscription.Controller
export class SubscriptionController {
  constructor(private service: SubscriptionService) {}

  async create(@createSubscription.Body() body: Body<createSubscription>) {
    await this.service.create('', body);
  }
}
