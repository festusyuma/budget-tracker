'use client';

import { ChevronLeftIcon } from '@radix-ui/react-icons';
import { useRouter } from 'next/navigation';

export function BackBtn() {
  const router = useRouter();

  return (
    <div
      onClick={() => router.back()}
      className="flex items-center gap-1 cursor-pointer"
    >
      <ChevronLeftIcon className="text-grey2 w-4 h-4" />
      <p className="text-grey2 text-sm">Back</p>
    </div>
  );
}
