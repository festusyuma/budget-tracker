import { FC, ReactNode } from 'react';

import { cn } from '@/app/utils';

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

export const Container: FC<ContainerProps> = ({ className, children }) => {
  return (
    <div className={cn('bg-white rounded-xl flex gap-6 p-4', className)}>
      {children}
    </div>
  );
};
