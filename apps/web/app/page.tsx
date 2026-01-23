'use client';

import { useMutation } from '@app/api-client/client';

import { login } from '@/api/auth.request';

export default function Index() {
  const { trigger } = useMutation(['*'], login, {
    onSuccess(data) {
      console.log(data.nextStep);
    },
    onError(e) {
      console.error('err :: ', e);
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
