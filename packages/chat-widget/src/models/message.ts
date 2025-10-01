export interface Message {
  id: string;
  content: string;
  createdByUserId: string;
  createdAt: string;
  isRead: boolean;
  updatedAt: string;
  deletedAt?: string;
}
