import { Controller, Logger } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class EventController {
  constructor() {
    /** keep */
  }

  @MessagePattern('REFRESH_SUBSCRIPTIONS')
  async refreshSubscriptions() {
    Logger.log('Test event');
    return true;
  }

  @MessagePattern('START_BUDGET_PERIOD')
  async startBudgetPeriod() {
    Logger.log('Test event');
    return true;
  }
}
