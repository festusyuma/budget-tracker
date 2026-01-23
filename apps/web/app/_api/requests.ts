'use server';

import { createApiFactory } from '@app/api-client/server';
import type { Schema } from '@app/schema';
import { rpcClient } from '@fy-tools/rpc-client';
import { redirect } from 'next/navigation';

import { getAuthToken, setAuthToken } from '@/api/util/auth';

const client = rpcClient<Schema>({
  baseURL: process.env.BACKEND_BASE_URL,
  headers: { ORGANISATION_ID: 'nestle' },
});

export type client = typeof client;

async function refreshToken() {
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

const { createApi } = createApiFactory({
  getAccessToken: async () => (await getAuthToken()).access,
  onAuthorized: () => redirect('/'),
  refreshToken,
});

export const login = createApi(client.auth.post_login, {
  tags: ['*'],
  authorized: false,
  isMutation: true,
  async postRequest(res, payload) {
    if (res.nextStep === 'DONE') {
      await setAuthToken({ ...res.authToken, username: payload.body.username });
      redirect('/dashboard');
    }
  },
});

export type login = typeof login.$infer;

export const validateToken = createApi(client.auth.get_validate__token);
export type validateToken = typeof validateToken;

export const initFileUpload = createApi(client.file.post_init_upload);
export type initFileUpload = typeof initFileUpload.$infer;

export const completeFileUpload = createApi(client.file.patch_complete_upload);
export type completeFileUpload = typeof completeFileUpload.$infer;
