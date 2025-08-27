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
