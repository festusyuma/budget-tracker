/* eslint-disable @typescript-eslint/no-explicit-any */
/** Warning! Do not import into a client component */

import { TablePagination } from '@components/widgets/Table/TablePagination';
import { FC, Suspense } from 'react';
import { v4 } from 'uuid';

import { cn } from '@/app/utils';

import { ScrollArea } from '../../ui/scroll-area';
import {
  Table as UITable,
  TableHead,
  TableHeader,
  TableRow,
} from '../../ui/table';
import { TableBody } from './TableBody';
import { TableSkeleton } from './TableSkeleton';
import { TableFetcher, TableHeadingProp, TableItem } from './types';

type Props<T extends any[], TH extends TableHeadingProp> = {
  fetcher: TableFetcher<T>;
  className?: string;
  name: string;
  heading: TH;
  body: FC<{ data: TableItem<T>; id: number }>;
  pagination?: boolean;
};

export async function Table<T extends any[], TH extends TableHeadingProp>({
  className,
  name,
  heading,
  body,
  fetcher,
  pagination,
}: Props<T, TH>) {
  const data = fetcher();
  const bodyKey = v4();

  // console.log('entered table', name, bodyKey);

  return (
    <ScrollArea className={'relative'}>
      <UITable className={cn(className)} id={name}>
        <TableHeader className={'sticky top-0 z-10'}>
          <TableRow>
            {heading.map((item, index) => (
              <TableHead
                key={`${name}-heading-${index}`}
                className={cn('whitespace-nowrap text-grey2', item.className)}
              >
                {item.title}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <Suspense
          fallback={<TableSkeleton rows={10} columns={heading.length} />}
          key={bodyKey}
        >
          <TableBody name={name} body={body} data={data} />
        </Suspense>
      </UITable>

      {pagination && (
        <Suspense>
          <TablePagination data={data} />
        </Suspense>
      )}
    </ScrollArea>
  );
}
