'use client';

import { login } from '@/api/requests';
import { useMutation } from '@/app/_hooks/util/use-mutation';

export default function Index() {
  const { trigger } = useMutation([], login, {
    onSuccess(data) {
      console.log(data.nextStep);
    },
  });

  return (
    <div>
      Page
      <div
        onClick={() =>
          trigger({
            body: { username: '', password: '' },
          })
        }
      >
        Click me
      </div>
    </div>
  );
}
