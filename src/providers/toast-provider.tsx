import { createContext, ReactNode, useContext, useState } from "react";
import { v4 as uuid } from "uuid";

export type ToastType = "success" | "error" | "info" | "warning";
export type ToastPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "top-center"
  | "bottom-center";
export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number; // ms
  position?: ToastPosition;
}

export interface INewToast {
  id?: string;
  type?: ToastType;
  message: string;
  duration?: number; // ms
  position?: ToastPosition;
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (toast: INewToast) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = ({
    message,
    type = "info",
    duration = 1500,
    position = "top-right",
  }: INewToast) => {
    setToasts((prev) => {
      const existing = prev.find(
        (t) => t.message === message && t.type === type && t.position === position
      );

      if (existing) {
        clearTimeout((existing as any)._timeoutId);
        const timeoutId = setTimeout(() => removeToast(existing.id), duration);
        (existing as any)._timeoutId = timeoutId;
        return [...prev];
      }

      const newToast: Toast = { id: uuid(), type, message, duration, position };
      const timeoutId = setTimeout(() => removeToast(newToast.id), duration);
      (newToast as any)._timeoutId = timeoutId;

      return [...prev, newToast];
    });
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
};
