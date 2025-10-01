import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { MessageAPI } from "@/apis/AMessage";
import { TSearchConversationFilter } from "@/constants/types";
import { PaginatedResponse } from "@/models/pagination";
import { Message } from "@/models/message";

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
