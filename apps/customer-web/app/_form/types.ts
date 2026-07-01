import type { ReactNode } from 'react';

export type SelectItem<T> = {
  label: ReactNode;
  value: T;
  keywords: string[];
};
