import type { ApiResponse } from "./api-response";

export interface Pagination<T = any> {
  items: any;
  map(arg0: (msg: any) => { role: any; content: any }): unknown;
  data: T[];
  size: number;
  page: number;
  total: number;
  totalInPage: number;
  totalPage: number;
}

export interface CursorPagination<T = any> {
  messages: T[];
  cursor: string;
}

export type PaginatedResponse<T> = ApiResponse<Pagination<T>>;
export type CursorPaginatedResponse<T> = ApiResponse<CursorPagination<T>>;
