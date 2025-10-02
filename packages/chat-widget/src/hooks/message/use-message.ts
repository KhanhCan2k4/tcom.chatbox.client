import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { MessageAPI } from "@chat-widget/apis/AMessage";
import { TSearchConversationFilter } from "@chat-widget/constants/types";
import { PaginatedResponse } from "@chat-widget/models/pagination";
import { Message } from "@chat-widget/models/message";

export const useSearchConversation = (
  chatId: string,
  filters: TSearchConversationFilter,
  options?: Omit<UseQueryOptions<PaginatedResponse<Message>>, "queryKey" | "queryFn">
) => {
  return useQuery<PaginatedResponse<Message>>({
    queryKey: ["messages", "search", chatId, JSON.stringify(filters)],
    queryFn: () => MessageAPI.searchConversation(chatId, filters),
    enabled: !!chatId,
    ...options,
  });
};
