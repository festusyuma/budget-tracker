import { BackendApp } from '../schema/app';

export const cashFlow = BackendApp.C.cash_flow;

export const createCashFlow = cashFlow.R.default.POST;
export type createCashFlow = typeof createCashFlow._schema;

export const updateCashFlow = cashFlow.R.default.PATCH;
export type updateCashFlow = typeof updateCashFlow._schema;

export const getCashFlows = cashFlow.R.default.GET;
export type getCashFlows = typeof getCashFlows._schema;

export const initCashFlowReceipt = cashFlow.R.receipt.init.POST;
export type initCashFlowReceipt = typeof initCashFlowReceipt._schema;

export const createCashFlowFromReceipt = cashFlow.R.receipt.POST;
export type createCashFlowFromReceipt =
  typeof createCashFlowFromReceipt._schema;

export type ParsedReceiptItem = {
  name: string;
  category: string;
  amount: number;
  paid_date?: Date;
};
