import { FileService } from '@app/file';
import type { Body, Query } from '@fy-tools/rpc-server';
import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { Updateable } from 'kysely';

import { CategoryService } from '../category/category.service';
import { StatusEnum } from '../db/enums';
import type { CashFlow } from '../db/types';
import { RecurringService } from '../recurring/recurring.service';
import { ModelService } from '../util/model.service';
import { CashFlowRepo } from './cashflow.repo';
import {
  createCashFlow,
  createCashFlowFromReceipt,
  getCashFlows,
  initCashFlowReceipt,
  ParsedReceiptItem,
  updateCashFlow,
} from './types';

@Injectable()
export class CashFlowService {
  constructor(
    private repo: CashFlowRepo,
    private categoryService: CategoryService,
    private recurringService: RecurringService,
    private fileService: FileService,
    private model: ModelService
  ) {}

  async initReceipt(userId: string, payload: Body<initCashFlowReceipt>) {
    const { key, uploadUrl } = await this.fileService.initClientSingleUpload({
      name: `receipt-${Date.now()}`,
      mimetype: payload.mimetype,
      access: 'private',
    });

    return { key, uploadUrl };
  }

  async create(userId: string, payload: Body<createCashFlow>) {
    const { name, amount, paid_date, type, cycle_id, status } = payload;

    let category = payload.category;

    if (!category) {
      const existingCategories = await this.categoryService.listNames();
      category = await this.resolveCategory(
        name,
        amount.toString(),
        existingCategories
      );
    }

    if (status === StatusEnum.completed) {
      void this.categoryService.upsert(category);
    }

    const base = {
      user_id: userId,
      name: name.toLowerCase(),
      category: category?.toLowerCase(),
      amount: amount.toString(),
      paid_date,
      type,
      cycle_id,
      status,
    };

    let recurring_id: string | null = null;

    if (payload.recurring) {
      const rec = await this.recurringService.create(userId, {
        frequency: payload.frequency,
        start_date: paid_date,
      });

      recurring_id = rec.id;
    }

    await this.repo.create({ ...base, recurring_id });
  }

  async update(userId: string, payload: Body<updateCashFlow>) {
    const previous = await this.repo.findById(userId, payload.id);
    if (!previous) throw new BadRequestException('invalid cash flow id');

    const update: Updateable<CashFlow> = {};

    if (payload.amount !== undefined) update.amount = payload.amount.toString();
    if (payload.type !== undefined) update.type = payload.type;
    if (payload.name !== undefined) update.name = payload.name;
    if (payload.category !== undefined) update.category = payload.category;
    if (payload.paid_date !== undefined) update.paid_date = payload.paid_date;
    if (payload.status !== undefined) update.status = payload.status;

    await this.repo.updateById(payload.id, update);

    if (
      (payload.status !== previous.status && payload.status === 'completed') ||
      (payload.category && payload.category !== previous.category)
    ) {
      const category = payload.category || previous.category;
      void this.categoryService.upsert(category);
    }
  }

  async list(userId: string, query: Query<getCashFlows>) {
    const filter = { userId, cycle_id: query.cycle_id, type: query.type };
    const [items, total] = await Promise.all([
      this.repo.list({ ...filter, page: query.page, size: query.size }),
      this.repo.count(filter),
    ]);

    return {
      items: items.map((item) => ({
        ...item,
        amount: Number(item.amount),
      })),
      total,
    };
  }

  async createFromReceipt(
    userId: string,
    payload: Body<createCashFlowFromReceipt>
  ) {
    const [existingCategories, fileUrl] = await Promise.all([
      this.categoryService.listNames(),
      this.fileService.getFileUrl(payload.file),
    ]);

    const parsed = await this.extractFromReceipt(fileUrl, existingCategories);
    if (!parsed.length) return;

    await Promise.all(
      parsed.map(async (item) => {
        return this.create(userId, {
          name: item.name.toLowerCase(),
          category: item.category.toLowerCase(),
          amount: item.amount,
          paid_date: item.paid_date ?? new Date(),
          type: 'expense',
          cycle_id: payload.cycle_id,
          receipt_url: payload.file,
          status: StatusEnum.pending,
        });
      })
    );
  }

  private async extractFromReceipt(
    url: string,
    existingCategories: string[]
  ): Promise<ParsedReceiptItem[]> {
    const prompt = `
    You are an expert in parsing receipts and invoices. Read the content of the attached image and extract a list of items as a JSON array of ParsedReceiptItem objects.

    TypeScript definition:
    type ParsedReceiptItem = {
      name: string;
      category: string;
      amount: number;
      paid_date?: Date;
    }

    When assigning a category, prefer one(except uncategorized, this should be used when no match can be found or generated) from this list if it fits well: ${
      existingCategories.length ? existingCategories.join(', ') : ''
    } if not generate use a new short lowercase category name if none of the existing ones are a good match.
    `;

    return this.model.generateJson<ParsedReceiptItem[]>(
      prompt,
      [url],
      [
        {
          name: 'Meat pie',
          amount: 10,
          category: 'food',
          paid_date: new Date(),
        },
      ]
    );
  }

  private async resolveCategory(
    name: string,
    amount: string,
    existingCategories: string[]
  ): Promise<string> {
    try {
      const res = await this.model.generateJson<{ name: string }>(
        `You are a personal finance assistant. Categorize the following transaction.

Transaction name: "${name}"
Amount: ${amount}

Existing categories: ${
          existingCategories.length ? existingCategories.join(', ') : 'none yet'
        }

Pick the best matching existing category if one fits well, or suggest a short, lowercase, category name.
Return only the category object`,
        [],
        { name: 'uncategorized' }
      );

      return res.name;
    } catch (e) {
      Logger.error('failed to generate category', e);
      return 'uncategorized';
    }
  }
}
