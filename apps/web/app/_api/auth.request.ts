'use server';

import type { Schema } from '@app/schema';
import { type InferError, rpcClient } from '@fy-tools/rpc-client';
import { createApiFactory } from '@fy-tools/rpc-client-nextjs/server';
import { redirect } from 'next/navigation';

import { getAuthToken, setAuthToken } from '@/api/util/auth';

export async function refreshToken() {
  const token = await getAuthToken();
  let accessToken = token.access;

  /** Attempt to refresh token if auth token cookie has expired */
  if (!accessToken && token.refresh && token.username) {
    try {
      const res = await client.auth.post_refresh__token({
        body: { username: token.username, refreshToken: token.refresh },
      });

      if (res.data.nextStep === 'DONE') {
        accessToken = res.data.authToken.access;
        await setAuthToken(
          Object.assign(res.data.authToken, { username: token.username })
        );
      }
    } catch (_) {
      /* empty */
    }
  }

  if (!accessToken) redirect('/');
}

const client = rpcClient<Schema>({ baseURL: process.env.BACKEND_BASE_URL });

const { createApi } = createApiFactory<InferError<Schema>>({
  getAccessToken: async () => (await getAuthToken()).access,
  onAuthorized: () => redirect('/'),
  refreshToken,
});

export const login = createApi(client.auth.post_login);
export type login = typeof login.$infer;

export const changePassword = createApi(client.auth.patch_change__password);
export type changePassword = typeof changePassword.$infer;

export const validateToken = createApi(client.auth.get_validate__token);
export type validateToken = typeof validateToken.$infer;
