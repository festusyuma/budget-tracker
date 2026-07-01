'use client';

import { useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

import {
  Pagination as UIPagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '../../ui/pagination';

type Props = {
  totalItems: number;
};

export function Pagination(props: Props) {
  const searchParams = useSearchParams();

  const page = Number(searchParams.get('page')) || 0;
  const size = Number(searchParams.get('size')) || 10;
  const totalPages = Math.ceil(props.totalItems / size);

  const getPageLink = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams);
      params.set('page', page.toString());

      return `?${params.toString()}`;
    },
    [searchParams]
  );

  return (
    <div className="py-4 px-5 flex items-center justify-between mt-auto">
      <p className="text-[#5F5F61] text-xs whitespace-nowrap">
        Showing {`${page * size + 1} - ${page * size + size}`} of{' '}
        <b className="text-dark-100">{props.totalItems}</b> items
      </p>
      <UIPagination className="ml-auto mr-0 w-auto">
        <PaginationContent>
          {page > 0 && (
            <PaginationItem>
              <PaginationPrevious
                href={getPageLink(page - 1)}
                scroll={false}
                prefetch={true}
              >
                Previous
              </PaginationPrevious>
            </PaginationItem>
          )}

          {page < totalPages - 1 && (
            <PaginationItem>
              <PaginationNext
                href={getPageLink(page + 1)}
                scroll={false}
                prefetch={true}
              >
                Next
              </PaginationNext>
            </PaginationItem>
          )}
        </PaginationContent>
      </UIPagination>
    </div>
  );
}
