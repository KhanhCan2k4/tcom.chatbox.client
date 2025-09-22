export interface IModalProps {
  title: string;
  description?: string;
  open: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "5xl" | "2xl";
  onClose: () => void;
  children?: React.ReactNode;
  isLoading?: boolean;
  backdrop?: "blur-xs" | "blur-xl" | "blur-2xl" | "blur-3xl";
  modalBackground?: string;
  top?: number;
  left?: number;
  right?: number;
  bottom?: number;
  width?: number;
  padding?: number;
  backgroundOverlay?: string;
  rounded?: "xs" | "xl" | "2xl" | "none";
}

export interface IModalContent {
  title: string;
  description?: string;
}

export interface IModal<T = any> {
  type: string;
  content?: IModalContent;
  data?: T;
  onConfirm?: (data?: T) => void;
  onCancel?: () => void;
}

export interface IChatHistoryItem {
  id: string;
  title?: string;
  createdAt?: string;
  [key: string]: any;
}
