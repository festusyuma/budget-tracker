'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PropsWithChildren } from 'react';

import { cn } from '@/app/utils';

interface Props {
  tag: string;
  className?: string;
  prefetch?: boolean;
}

export function TabMenuItem({
  tag,
  children,
  className,
  prefetch,
}: PropsWithChildren<Props>) {
  const searchParams = useSearchParams();
  const active = searchParams.get('tab');

  function getLink(tab: string) {
    const params = new URLSearchParams(searchParams);
    params.set('tab', tab);

    return `?${params.toString()}`;
  }

  return (
    <Link
      tabIndex={0}
      className={cn(
        'py-2 px-5 ease-in-out transition-all duration-200 cursor-pointer text-sm text-black font-medium',
        'hover:border-button hover:border-b-2',
        active === tag &&
          'text-button font-semibold bg-primary-foreground border-b-2 border-button',
        className
      )}
      href={getLink(tag)}
      prefetch={prefetch}
      scroll={false}
    >
      {children}
    </Link>
  );
}
