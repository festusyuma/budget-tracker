import React, { PropsWithChildren } from 'react';

import { validateToken } from '@/api/requests';

export default async function Layout({ children }: PropsWithChildren) {
  const res = await validateToken({});
  console.log({ res });

  return <div className="flex relative">{children}</div>;
}
