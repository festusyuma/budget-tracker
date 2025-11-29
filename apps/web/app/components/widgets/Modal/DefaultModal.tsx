import { ComponentProps, PropsWithChildren, ReactNode } from 'react';

import { cn } from '@/app/utils';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../ui/dialog';

type Props = ComponentProps<typeof Dialog> & {
  heading: string | ReactNode;
  description?: string;
  trigger?: ReactNode;
  className?: string;
};

export function DefaultModal({
  heading,
  description,
  children,
  trigger,
  ...props
}: PropsWithChildren<Props>) {
  return (
    <Dialog {...props} modal>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent
        className={cn(
          'sm:max-w-sm overflow-y-scroll max-h-screen flex flex-col gap-5 min-h-screen',
          props.className
        )}
      >
        <DialogHeader className="border-b border-border pb-5">
          <DialogTitle>{heading}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
