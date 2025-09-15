export interface IModalProps {
  title: string;
  description?: string;
  open: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "5xl";
  onClose: () => void;
  children?: React.ReactNode;
  isLoading?: boolean;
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
