import { type } from 'arktype';

export const PaginationRequest = type({
  'page?': type('string.numeric'),
  'size?': type('string.numeric'),
}).pipe(
  (data) => ({
    page: Number(data.page ?? 0),
    size: Number(data.size ?? 10),
  }),
  type({ page: 'number', size: 'number' })
);

export type PaginationRequest = typeof PaginationRequest.infer;

export const BooleanType = type('"true" | "false" | boolean').pipe(
  (i) => (typeof i === 'string' ? i === 'true' : i),
  type('boolean')
);

export const DateType = type('string.date.iso.parse').to('Date');

export const UrlType = type('string.url.parse').to('string');
