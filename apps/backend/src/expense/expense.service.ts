import { Body, Params } from '@fy-tools/rpc-server';
import { Injectable } from '@nestjs/common';

import { ModelService } from '../util/model.service';
import { ExpenseRepo } from './expense.repo';
import {
  createExpense,
  deleteExpense,
  ParsedReceiptExpense,
  updateExpense,
} from './types';

@Injectable()
export class ExpenseService {
  constructor(private repo: ExpenseRepo, private model: ModelService) {}

  async create(payload: Body<createExpense> | Array<Body<createExpense>>) {
    await this.repo.create(
      Array.isArray(payload)
        ? payload.map((p) => ({ ...p, amount: p.amount.toString() }))
        : { ...payload, amount: payload.amount.toString() }
    );
  }

  async update(payload: Body<updateExpense>) {
    await this.repo.updateById(payload.id, {
      ...payload,
      amount: payload.amount.toString(),
    });
  }

  async remove(params: Params<deleteExpense>) {
    await this.repo.deleteById(params.expense_id);
  }

  async extractExpensesFromReceipt(
    receiptUrl: string
  ): Promise<ParsedReceiptExpense[]> {
    const prompt = `
    You are a expert in parsing receipts and invoices. Your task is to read content of the attached image and extract list of items format it as a JSON array of \`ParsedReceiptExpense\` objects.

    Here is the TypeScript definition for \`ParsedReceiptExpense\`:

    \`\`\`typescript
    type ParsedReceiptExpense = {
      /**
       * Name of item
       * */
      name: string;
      /**
       * Category of item, e.g utility, food, e.t.c
       * */
      category: string;
      /**
       * Amount of item
       * */
      amount: number;
      /**
       *  Date due for invoices or subscriptions
       * */
      due_date?: Date;
      /**
       * Date of item paid if regular receipt
       * */
      paid_date?: Date;
    }
    \`\`\`
    `;

    return this.model.generateJson<ParsedReceiptExpense[]>(
      prompt,
      [receiptUrl],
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
}
