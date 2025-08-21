export type Message = {
  id: string;
  content: string;
  creator_id: string;
  is_read?: boolean;
  created_at?: string;
};
