import { ComponentProps, ReactNode, Suspense } from 'react';

type Props = ComponentProps<typeof Suspense> & {
  error?: ReactNode;
};

export function SuspenseWithError({ error, ...props }: Props) {
  try {
    return <Suspense {...props} />;
  } catch (e) {
    return error ?? <div>Ops, An error occurred!</div>;
  }
}
