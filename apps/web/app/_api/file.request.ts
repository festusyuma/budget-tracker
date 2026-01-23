'use server';

import { createApiFactory } from '@app/api-client/server';
import type { Schema } from '@app/file/schema';
import { rpcClient } from '@fy-tools/rpc-client';
import { redirect } from 'next/navigation';

import { refreshToken } from './auth.request';
import { getAuthToken } from './util/auth';

const client = rpcClient<Schema>({
  baseURL: process.env.BACKEND_BASE_URL,
});

const apiFactory = createApiFactory({
  getAccessToken: async () => (await getAuthToken()).access,
  onAuthorized: () => redirect('/'),
  refreshToken,
});

export const initFileUpload = apiFactory.createApi(
  client.file.post_init_upload
);
export type initFileUpload = typeof initFileUpload.$infer;

export const completeFileUpload = apiFactory.createApi(
  client.file.patch_complete_upload
);
export type completeFileUpload = typeof completeFileUpload.$infer;
