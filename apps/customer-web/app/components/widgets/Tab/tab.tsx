'use client';

import { PropsWithChildren } from 'react';

import { cn } from '@/app/utils';

type TabProps = {
  className?: string;
};

export function Tab({ className, children }: PropsWithChildren<TabProps>) {
  return (
    <div className={cn('flex flex-col w-full', className)}>{children}</div>
  );
}
