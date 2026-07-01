import { DateTime } from 'luxon';

import type { Frequency } from '../../db/enums';

export function getNextRecurringDate(date: Date, frequency: Frequency): Date {
  const dt = DateTime.fromJSDate(date);

  const nextDate = () => {
    switch (frequency) {
      case 'daily':
        return dt.plus({ days: 1 });
      case 'weekly':
        return dt.plus({ weeks: 1 });
      case 'biweekly':
        return dt.plus({ weeks: 2 });
      case 'monthly':
        return dt.plus({ months: 1 });
    }
  };

  return nextDate().startOf('day').toJSDate();
}
