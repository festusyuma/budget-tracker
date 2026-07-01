import { App, Controller, HttpMethod, Route } from '@fy-tools/rpc-server';
import { type } from 'arktype';

import {
  CashFlow,
  CashFlowType,
  Category,
  Cycle,
  DefaultResponse,
  Profile,
  Recurring,
} from './entities.js';
import { BooleanType, DateType, PaginationRequest } from './utils.js';

export const Schema = new App()
  .controller(
    new Controller('cash_flow')
      // create new cash flow, mark as completed
      // when marked as recurring, create a new recurring and add id to current cash flow
      .route(
        new Route('', HttpMethod.POST)
          .body(
            CashFlow.omit('id', 'category').merge(
              type({ 'category?': 'string' })
            )
          )
          .response(DefaultResponse)
          .authorized()
      )
      // update cash flow
      .route(
        new Route('', HttpMethod.PATCH)
          .body(
            CashFlow.omit('id', 'recurring', 'cycle_id')
              .partial()
              .merge(type({ id: 'string' }))
          )
          .response(DefaultResponse)
          .authorized()
      )
      // fetch cash flow based on cycle and type
      .route(
        new Route('', HttpMethod.GET)
          .query(
            PaginationRequest.merge(
              type({ cycle_id: 'string', type: CashFlowType })
            )
          )
          .response(
            DefaultResponse.merge(
              type({ data: { items: CashFlow.array(), total: 'number' } })
            )
          )
          .authorized()
      )
      // init receipt upload — returns a signed upload url and file key
      .route(
        new Route('receipt/init', HttpMethod.POST)
          .body(
            type({ mimetype: '"image/jpeg" | "image/png" | "application/pdf"' })
          )
          .response(
            DefaultResponse.merge(
              type({ data: { uploadUrl: 'string', key: 'string' } })
            )
          )
          .authorized()
      )
      // generate cash flow list based on items on a  receipt using the ai sdk,
      // create all cash flow on list but mark as pending
      .route(
        new Route('receipt', HttpMethod.POST)
          .body(type({ file: 'string', cycle_id: 'string' }))
          .response(DefaultResponse)
          .authorized()
      )
  )
  .controller(
    new Controller('recurring')
      // update recurring
      .route(
        new Route('', HttpMethod.PATCH)
          .body(
            Recurring.omit('id', 'start_date')
              .partial()
              .merge(type({ id: 'string' }))
          )
          .response(DefaultResponse)
      )
      // get all upcoming recurring payments, fetch the end date of cycle_id,
      // find recurring with next payment date in cycle do a join to the most recent cash flow
      .route(
        new Route('', HttpMethod.GET)
          .query(
            PaginationRequest.merge(
              type({ cycle_id: 'string', type: CashFlowType })
            )
          )
          .response(
            DefaultResponse.merge(
              type({ data: { items: Recurring.array(), total: 'number' } })
            )
          )
      )
  )
  .controller(
    new Controller('cycle')
      // create new cycle
      .route(
        new Route('', HttpMethod.POST)
          .body(Cycle.omit('id', 'end_date'))
          .response(DefaultResponse)
          .authorized()
      )
      // get all cycles
      .route(
        new Route('', HttpMethod.GET)
          .query(
            PaginationRequest.merge(
              type({ 'start_date?': DateType, 'end_date?': DateType })
            )
          )
          .response(
            DefaultResponse.merge(
              type({ data: { items: Cycle.array(), total: 'number' } })
            )
          )
          .authorized()
      )
      // get current cycle
      .route(
        new Route('current', HttpMethod.GET)
          .response(DefaultResponse.merge(type({ data: Cycle })))
          .authorized()
      )
      // get cycle by id
      .route(
        new Route(':cycle_id', HttpMethod.GET)
          .params(type({ cycle_id: 'string' }))
          .response(DefaultResponse.merge(type({ data: Cycle })))
          .authorized()
      )
      // end cycle by id
      .route(
        new Route(':cycle_id/end', HttpMethod.PUT)
          .params(type({ cycle_id: 'string' }))
          .body(
            type({
              // if true, use the end_date and frequency of previous cycle to create a new one
              start_new: BooleanType.default('true'),
            })
          )
          .response(DefaultResponse)
          .authorized()
      )
  )
  .controller(
    new Controller('category').route(
      new Route('', HttpMethod.GET)
        .response(DefaultResponse.merge(type({ data: Category.array() })))
        .authorized()
    )
  )
  .controller(
    new Controller('profile')
      // fetch logged in user's profile
      .route(new Route('', HttpMethod.GET).response(Profile).authorized())
      // update logged in user's profile
      .route(
        new Route('', HttpMethod.PATCH)
          .body(Profile.omit('email'))
          .response(DefaultResponse)
          .authorized()
      )
  )
  .error(400, type({ message: type('string').array() }))
  .error('default', type({ message: 'string' }));

export type Schema = typeof Schema;
