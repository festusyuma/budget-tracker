import { Body, Params, Query } from '@fy-tools/rpc-server';
import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { DateTime } from 'luxon';

import { CycleRepo } from './cycle.repo';
import { createCycle, endCycle, getCycle, getCycles } from './types';
import { nextEndDate } from './util/next-end-date';

@Injectable()
export class CycleService {
  constructor(private repo: CycleRepo) {}

  async create(userId: string, payload: Body<createCycle>) {
    const current = await this.repo.getCurrent(userId);
    if (current) {
      throw new HttpException('a cycle is already active', HttpStatus.CONFLICT);
    }

    const start = DateTime.fromJSDate(payload.startDate).startOf('day');
    const end = nextEndDate(start, payload.frequency).endOf('day');

    await this.repo.create({
      user_id: userId,
      name:
        payload.name ??
        `${start.toFormat('dd-MMM-yyyy')} - ${end.toFormat('dd-MMM-yyyy')}`,
      start_date: start.toJSDate(),
      end_date: end.toJSDate(),
      frequency: payload.frequency,
    });
  }

  async list(userId: string, query: Query<getCycles>) {
    const filter = {
      userId,
      start_date: query.start_date,
      end_date: query.end_date,
    };
    const [items, total] = await Promise.all([
      this.repo.list({ ...filter, page: query.page, size: query.size }),
      this.repo.count(filter),
    ]);
    return { items, total };
  }

  async getCurrent(userId: string) {
    const found = await this.repo.getCurrent(userId);
    if (!found) {
      throw new HttpException('no active cycle', HttpStatus.BAD_REQUEST);
    }
    return found;
  }

  async get(userId: string, params: Params<getCycle>) {
    const found = await this.repo.getById(userId, params.cycle_id);
    if (!found) {
      throw new HttpException('invalid cycle id', HttpStatus.BAD_REQUEST);
    }
    return found;
  }

  async end(userId: string, params: Params<endCycle>, body: Body<endCycle>) {
    const found = await this.repo.getById(userId, params.cycle_id);
    if (!found) throw new BadRequestException('invalid cycle id');

    const cycleEndDate = DateTime.now().endOf('day').toJSDate();

    if (found.end_date <= cycleEndDate) {
      throw new BadRequestException('cycle already ended');
    }

    if (cycleEndDate <= found.start_date) {
      throw new BadRequestException('cycle has not started');
    }

    await this.repo.endById(params.cycle_id, cycleEndDate);

    if (body.start_new) {
      const newStart = DateTime.fromJSDate(new Date(found.end_date))
        .plus({ day: 1 })
        .startOf('day');

      await this.repo.create({
        user_id: userId,
        name: found.name,
        start_date: newStart.toJSDate(),
        frequency: found.frequency,
        end_date: nextEndDate(newStart, found.frequency)
          .endOf('day')
          .toJSDate(),
      });
    }
  }
}
