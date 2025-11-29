import type {
  ApiRouteFunction,
  InferOptions,
  InferPayload,
  InferResponse,
} from '@fy-tools/rpc-client';
import { AxiosError, AxiosResponse } from 'axios';
import useSWR, { type Key, type SWRConfiguration } from 'swr';

import { AppError, ClientApiFunction } from '@/api/create-api';

export function useFetcher<
  T extends ClientApiFunction & { Infer: ApiRouteFunction },
  Payload extends InferPayload<T['Infer']>,
  Response extends InferResponse<T['Infer']>
>(
  keys: Key,
  getMethod: T,
  args: Payload,
  options?: InferOptions<T['Infer']>,
  config?: SWRConfiguration<Response, AppError>
) {
  return useSWR<Response, AppError>(
    keys,
    async () => {
      const res = (await getMethod(args, options)) as Response;
      if (res && typeof res === 'object' && 'error' in res) {
        throw new AxiosError(
          'Api Error',
          undefined,
          options,
          null,
          res.error as unknown as AxiosResponse
        );
      }

      return res as Response;
    },
    {
      shouldRetryOnError: false,
      revalidateOnFocus: false,
      ...(config ?? {}),
    }
  );
}
