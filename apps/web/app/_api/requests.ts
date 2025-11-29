'use server';

import { InferResponse } from '@fy-tools/rpc-client';
import { redirect } from 'next/navigation';

import { setAuthToken } from '@/api/util/auth';

import { client, createApi } from './create-api';

export const login = createApi(['*'], client.AUTH___CUSTOM.$post_LOGIN, {
  authorized: false,
  async postRequest(res, payload) {
    if (res.nextStep === 'DONE') {
      await setAuthToken({ ...res.authToken, username: payload.body.email });
      redirect('/dashboard');
    }
  },
});

export type login = typeof login.Params;

export const validateToken = createApi([], client.AUTH.$get_VALIDATE__TOKEN);
export type validateToken = typeof validateToken;

export const refreshToken = createApi([], client.AUTH.$post_REFRESH__TOKEN, {
  async postRequest(res, payload) {
    if (res.nextStep === 'DONE') {
      await setAuthToken({ ...res.authToken, username: payload.body.username });
    }
  },
});
export type refreshToken = typeof refreshToken;

export const initFileUpload = createApi([], client.FILE.$post_INIT_UPLOAD);
export type initFileUpload = typeof initFileUpload;

export const completeFileUpload = createApi(
  [],
  client.FILE.$patch_COMPLETE_UPLOAD
);
export type completeFileUpload = typeof completeFileUpload;

export const getAirtimeRedeemed = createApi(
  [],
  client.AIRTIME__REDEEMED.$get_DEFAULT,
  { authorized: false }
);

export type getAirtimeRedeemedType = typeof getAirtimeRedeemed.Infer;
export type airtimeRedeemedData = InferResponse<getAirtimeRedeemedType>;
export type airtimeRedeemedDataObj = airtimeRedeemedData['data'][number];
