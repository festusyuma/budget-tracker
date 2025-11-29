'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */

import { Pagination } from '@components/widgets/Pagination/Pagination';
import { use } from 'react';

import { TableFetcherData } from './types';

export function TablePagination<T extends any[]>(props: {
  data: TableFetcherData<T>;
}) {
  const res = use(props.data);
  if ('error' in res) return <Pagination totalItems={0} />;

  return <Pagination totalItems={res.total} />;
}
