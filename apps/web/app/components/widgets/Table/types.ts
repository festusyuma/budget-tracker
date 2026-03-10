import { ApiResponse } from '@fy-tools/rpc-client-nextjs';
import type { ReactNode } from 'react';

export type TableHeadingProp = ReadonlyArray<{
  title: string;
  className?: string;
}>;

export type TableBodyKeys<
  T extends TableHeadingProp,
  TI = T[Exclude<keyof T, keyof []>]
> = TI extends { key: string } ? TI['key'] : never;

export type TableBodyProp<T, TH extends TableHeadingProp> = {
  [key in TableBodyKeys<TH>]: (data: T) => ReactNode;
};

export type TableFetcher<T extends any[]> = () => TableFetcherData<T>;

export type TableFetcherData<T extends any[]> = Promise<
  ApiResponse<{ items: T; total: number }>
>;

export type TableBodyData<T> = T extends {
  Response: infer TA;
}
  ? TA extends { items: (infer TD)[] }
    ? TD
    : never
  : never;

export type TableItem<T> = T extends Array<infer TI> ? TI : never;
