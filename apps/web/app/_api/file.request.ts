'use server';

import type { Schema } from '@app/file/schema';
import { InferError, rpcClient } from '@fy-tools/rpc-client';
import { createApiFactory } from '@fy-tools/rpc-client-nextjs/server';
import { redirect } from 'next/navigation';

import { refreshToken } from './auth.request';
import { getAuthToken } from './util/auth';

const client = rpcClient<Schema>({
  baseURL: process.env.BACKEND_BASE_URL,
});

const apiFactory = createApiFactory<InferError<Schema>>({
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
