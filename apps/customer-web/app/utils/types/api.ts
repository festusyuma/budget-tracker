export type ApiResponse<T> = { errors: string[]; code?: string } | { data: T };
