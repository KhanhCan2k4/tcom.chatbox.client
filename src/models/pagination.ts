import type { ApiResponse } from "./api-response";

export interface Pagination<T = any> {
  data: T[];
  size: number;
  page: number;
  total: number;
  totalInPage: number;
  totalPage: number;
}

export interface CursorInfo {
  first: string;
  last: string;
}
export interface CursorPagination<T = any> {
  data: never[];
  messages: T[];
  cursors: CursorInfo;
}

export type PaginatedResponse<T> = ApiResponse<Pagination<T>>;
export type CursorPaginatedResponse<T> = ApiResponse<CursorPagination<T>>;
