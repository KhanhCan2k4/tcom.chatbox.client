export type TMessageFilter = {
  chatId: string;
  page: number;
  size: number;
  search?: string;
};

// Convert filter to query string for API
export function buildMessageQuery(filter: TMessageFilter): string {
  const params = new URLSearchParams();

  if (filter.chatId) params.append("chatId", filter.chatId);
  if (filter.page) params.append("page", filter.page.toString());
  if (filter.size) params.append("size", filter.size.toString());
  if (filter.search) params.append("search", filter.search);

  return params.toString();
}
