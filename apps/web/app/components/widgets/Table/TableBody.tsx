/* eslint-disable @typescript-eslint/no-explicit-any */

import { FC } from 'react';

import { TableBody as UITableBody } from '../../ui/table';
import { TableFetcherData, TableItem } from './types';

type Props<T extends any[]> = {
  name: string;
  data: TableFetcherData<T>;
  body: FC<{ data: TableItem<T>; id: number }>;
};

export async function TableBody<T extends any[]>({
  name,
  body,
  data,
}: Props<T>) {
  const res = await data;

  const Render = body;

  if ('error' in res) {
    console.log({ tableError: res });
    return null;
  }

  return (
    <>
      <UITableBody>
        {res.items?.map((data, rowIndex) => (
          <Render data={data} key={`${name}-row-${rowIndex}`} id={rowIndex} />
        ))}
      </UITableBody>
    </>
  );
}
