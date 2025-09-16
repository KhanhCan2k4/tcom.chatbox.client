export interface Message {
  role: Role;
  id: string;
  content: string;
  createdByUserId: string;
  createdAt: string;
  isRead: boolean;
  deletedAt?: string;
}
