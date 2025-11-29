import type { Schema } from '@app/schema';
import {
  ApiRouteFunction,
  InferError,
  InferOptions,
  InferPayload,
  InferResponse,
  rpcClient,
} from '@fy-tools/rpc-client';
import { AxiosError, AxiosRequestConfig } from 'axios';
import { revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';

import { getAuthToken, setAuthToken } from '@/api/util/auth';

export const client = rpcClient<Schema>({
  baseURL: process.env.BACKEND_BASE_URL,
  headers: { ORGANISATION_ID: 'nestle' },
});

export type AppError = InferError<Schema>;

export type ApiResponse<T> = { error: unknown } | T;

export type SuccessApiResponse<T> = T extends ApiResponse<infer TS>
  ? TS
  : never;

type ApiOptions<T extends ApiRouteFunction> = {
  authorized?: false;
  isMutation?: true;
  isFileDownload?: boolean;
  postRequest?: (
    response: InferResponse<T>,
    payload: InferPayload<T>
  ) => void | Promise<void>;
};

export type ClientApiFunction<TF extends ApiRouteFunction = any> = (
  payload: InferPayload<TF>,
  options?: InferOptions<TF>
) => Promise<ApiResponse<InferResponse<TF>>>;

// todo refactor into smaller functions for optimisation
export function createApi<TF extends ApiRouteFunction>(
  tags: string[],
  fn: TF,
  _options?: ApiOptions<TF>
) {
  return async function (
    payload: InferPayload<TF>,
    options: InferOptions<TF> = {} as InferOptions<TF>
  ): Promise<ApiResponse<InferResponse<TF>>> {
    const opt: AxiosRequestConfig<InferResponse<TF>> = {
      fetchOptions: { next: { tags } },
      headers: {},
    };

    if (_options?.isFileDownload) {
      opt.responseType = 'blob';
    }

    if (typeof _options?.authorized === 'undefined') {
      const token = await getAuthToken();

      let accessToken = token.access;

      /** Attempt to refresh token if auth token cookie has expired */
      if (!accessToken && token.refresh && token.username) {
        try {
          const res = await client.AUTH.$post_REFRESH__TOKEN({
            body: { username: token.username, refreshToken: token.refresh },
          });

          if (res.data.nextStep === 'DONE') {
            accessToken = res.data.authToken.access;
            await setAuthToken(
              Object.assign(res.data.authToken, { username: token.username })
            );
          }
        } catch {
          /* empty */
        }
      }

      if (!accessToken) redirect('/');

      opt.headers = {
        ...(opt.headers ?? {}),
        Authorization: `Bearer ${token.access}`,
      };
    }

    if (_options?.isMutation) {
      for (const i in tags) revalidateTag(tags[i], {});
    }

    let res: ApiResponse<InferResponse<TF>>;

    try {
      const _res = await fn(
        {
          body: await payload?.body,
          params: await payload?.params,
          query: payload?.query,
        },
        Object.assign(opt, options)
      );

      res = _res.data;
    } catch (_e) {
      console.error(`api error(${fn.name}) :: `, _e);
      const e = _e as AxiosError;

      if (!e.response) res = { error: {} };
      else {
        const headers = Object.fromEntries(
          Object.entries(e.response.headers).map(([k, v]) => [k, String(v)])
        );

        res = {
          error: {
            data: e.response.data,
            status: e.response.status,
            statusText: e.response.statusText,
            headers,
          },
        };
      }
    }

    if (typeof res !== 'object' || (res && !('error' in res))) {
      await _options?.postRequest?.(res, payload);
    }

    return res;
  } as ClientApiFunction<TF> & {
    Infer: TF;
    Body: InferPayload<TF>['body'];
    Params: InferPayload<TF>['params'];
    Query: InferPayload<TF>['query'];
    Response: InferResponse<TF>;
  };
}
