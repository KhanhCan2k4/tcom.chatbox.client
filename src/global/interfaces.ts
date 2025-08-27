export interface ILinkProps {
  href: string;
  icon?: React.ReactNode;
  label: string;
  color?: string;
}

export interface IInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
