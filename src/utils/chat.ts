export type TChatFilter = {
  page: number;
  size: number;
  type: number;
  search?: string;
};

// Convert filter to query string for API
export function buildChatQuery(filter: TChatFilter): string {
  const params = new URLSearchParams();

  if (filter.page) params.append("page", filter.page.toString());
  if (filter.size) params.append("size", filter.size.toString());
  if (filter.type !== undefined && filter.type !== null) {
    params.append("type", filter.type.toString());
  }
  if (filter.search) params.append("search", filter.search);

  return params.toString();
}
