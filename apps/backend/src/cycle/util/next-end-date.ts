import { DateTime } from 'luxon';

import type { Frequency } from '../../db/enums';

export function nextEndDate(start: DateTime, frequency: Frequency): DateTime {
  switch (frequency) {
    case 'daily':    return start.plus({ days: 1 });
    case 'weekly':   return start.plus({ weeks: 1 });
    case 'biweekly': return start.plus({ weeks: 2 });
    case 'monthly':  return start.plus({ months: 1 });
  }
}
