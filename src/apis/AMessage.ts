import { TMessageFilter } from "@/constants/types";
import api from "@/lib/api";
import { Message } from "@/models/message";
import { PaginatedResponse } from "@/models/pagination";
import { buildQuery } from "@/utils/build-query";

export const MessageAPI = {
  async getMessages(filters: TMessageFilter) {
    const query = buildQuery(filters);
    try {
      const res = await api.get<PaginatedResponse<Message>>(`/messages?${query}`);
      if (res.data.statusCode !== 200) {
        console.error("Error fetching message:", res.data.message);
      }
      return res.data;
    } catch (error) {
      throw new Error("Failed to fetch data");
    }
  },
};
