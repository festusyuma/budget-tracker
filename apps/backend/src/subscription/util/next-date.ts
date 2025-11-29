import { HttpException } from '@nestjs/common';
import { DateTime } from 'luxon';

export type SubscriptionFrequency =
  | 'daily'
  | 'bi-weekly'
  | 'monthly'
  | 'quarterly'
  | 'semi-annual'
  | 'annually';

export function getNextSubscriptionDate(
  currentNextDate: Date | string,
  frequency: SubscriptionFrequency
): Date {
  const dt =
    typeof currentNextDate === 'string'
      ? DateTime.fromISO(currentNextDate)
      : DateTime.fromJSDate(currentNextDate);

  if (!dt.isValid) throw new Error('Invalid currentNextDate');

  switch (frequency) {
    case 'daily':
      return dt.plus({ days: 1 }).toJSDate();
    case 'bi-weekly':
      return dt.plus({ weeks: 2 }).toJSDate();
    case 'monthly':
      return dt.plus({ months: 1 }).toJSDate();
    case 'quarterly':
      return dt.plus({ months: 3 }).toJSDate();
    case 'semi-annual':
      return dt.plus({ months: 6 }).toJSDate();
    case 'annually':
      return dt.plus({ years: 1 }).toJSDate();
    default: {
      const neverCheck: never = frequency as never;
      throw new HttpException(
        `Unsupported frequency: ${String(neverCheck)}`,
        500
      );
    }
  }
}
