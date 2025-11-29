import { type } from 'arktype';

export const PaginationType = type({
  'page?': type('string').pipe((i) => Number(i ?? 0)),
  'size?': type('string').pipe((i) => Number(i ?? 10)),
});

export const BooleanType = type('"true" | "false" | boolean').pipe((i) =>
  typeof i === 'string' ? i === 'true' : i
);

export const DateType = type('string.date.iso | Date').pipe((i) => new Date(i));

export type PaginationType = typeof PaginationType.infer;

export type BooleanType = typeof BooleanType.infer;
