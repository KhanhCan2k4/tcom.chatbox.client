import type { ApiResponse } from "./api-response";

export interface IPagination<T = any> {
  data: T[];
  size: number;
  page: number;
  total: number;
  totalInPage: number;
  totalPage: number;
}

export interface ICursorInfo {
  first: string;
  last: string;
}

export interface ICursorHasMore {
  prev: boolean;
  next: boolean;
}

export interface ICursorPagination<T = any> {
  messages: T[];
  cursors: ICursorInfo;
  hasMore: ICursorHasMore;
}

export type PaginatedResponse<T> = ApiResponse<IPagination<T>>;
export type CursorPaginatedResponse<T> = ApiResponse<ICursorPagination<T>>;
