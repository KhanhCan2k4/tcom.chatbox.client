import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { MessageAPI, TSearchConversationFilter } from "@/apis/AMessage";
import { ApiResponse } from "@/models/api-response";
import { SearchConversationResponse } from "@/models/message";

export const useSearchConversation = (
  chatId: string,
  filters: TSearchConversationFilter,
  options?: Omit<UseQueryOptions<ApiResponse<SearchConversationResponse>>, "queryKey" | "queryFn">
) => {
  return useQuery<ApiResponse<SearchConversationResponse>>({
    queryKey: ["messages", "search", chatId, filters],
    queryFn: () => MessageAPI.searchConversation(chatId, filters),
    enabled: !!chatId,
    ...options,
  });
};
