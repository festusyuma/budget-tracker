import { cn } from '@/app/utils';

import { Skeleton } from '../ui/skeleton';

type Props = {
  rows?: number;
  columns?: number;
  className?: string;
  columnClassName?: string;
};

export function GridLoader(props: Props) {
  return (
    <div
      className={cn('grid h-full w-full gap-5', props.className)}
      style={{
        gridTemplateColumns: `repeat(${props.columns}, 1fr)`,
        gridTemplateRows: `repeat(${props.rows}, 1fr)`,
      }}
    >
      {Array.from(Array((props.rows ?? 1) * (props.columns ?? 1))).map(
        (_, r) => (
          <Skeleton
            key={`grid-loader-${r}`}
            className={cn(props.columnClassName)}
          />
        )
      )}
    </div>
  );
}
