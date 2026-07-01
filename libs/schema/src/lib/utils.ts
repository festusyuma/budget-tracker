import { type } from 'arktype';

export const PaginationRequest = type({
  page: ['string.numeric.parse', '=', '0'],
  size: ['string.numeric.parse', '=', '0'],
});

export type PaginationRequest = typeof PaginationRequest.infer;

export const BooleanType = type('"true" | "false" | boolean').pipe(
  (i) => (typeof i === 'string' ? i === 'true' : i),
  type('boolean')
);

export const DateType = type('string.date.iso.parse').to('Date');

export const UrlType = type('string.url.parse').to('string');
