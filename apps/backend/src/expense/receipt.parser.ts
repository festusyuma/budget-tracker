export type ParsedReceiptExpense = {
  name: string;
  category: string;
  amount: number;
  due_date?: Date | null;
  paid_date?: Date | null;
};

/**
 * Stub parser for extracting expenses from a receipt URL.
 * Implement actual parsing logic later.
 */
export async function extractExpensesFromReceipt(
  _receipt_url: string
): Promise<ParsedReceiptExpense[]> {
  // TODO: implement OCR/parsing logic
  return [];
}
