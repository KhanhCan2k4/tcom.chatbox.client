export interface Message {
  id: string;
  content: string;
  createdByUserId: string;
  createdAt: string;
  isRead: boolean;
  deletedAt?: string;
}

export interface SearchMessage {
  id: string;
  content: string;
  createdByUserId: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SearchConversationResponse {
  messages: SearchMessage[];
  messagesCount: number;
}
