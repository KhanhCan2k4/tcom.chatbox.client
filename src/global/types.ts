export type TButton = {
  label?: string;
  onClick?: () => void;
  variant?: "circle" | "pill" | "default";
  icon?: React.ReactNode;
  disabled?: boolean;
  color?: "green" | "red" | "blue" | "yellow" | "gray";
};

export type TChatMessageProps = {
  role: "user" | "bot";
  label: string;
};

export type SidebarMode = "chatbot" | "user";

export type TPost = {
  id: string;
  author: string;
  content: string;
};

export type TChat = {
  id: string;
  title: string;
  type: "bot" | "user";
  created_at: string;
  updated_at: string;
};

export type TMessage = {
  id: string;
  content: string;
  creator_id: string;
  status?: number;
  created_at?: string;
};
