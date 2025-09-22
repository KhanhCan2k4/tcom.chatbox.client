// ToastContainer.tsx
import { useToast } from "@/providers/toast-provider";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const typeStyles = {
  success: "bg-green-500 text-white",
  error: "bg-[#e12e27] text-white",
  info: "dark:bg-[#e3e3e3] dark:text-gray-600 bg-black text-white",
  warning: "bg-[#33291f] text-[#ffa726]",
};

const positionClasses: Record<string, string> = {
  "top-left": "top-5 left-5 items-start",
  "top-right": "top-5 right-5 items-end",
  "bottom-left": "bottom-5 left-5 items-start",
  "bottom-right": "bottom-5 right-5 items-end",
  "top-center": "top-5 left-1/2 -translate-x-1/2 items-center",
  "bottom-center": "bottom-5 left-1/2 -translate-x-1/2 items-center",
};

export default function ToastCustom() {
  const { toasts, removeToast } = useToast();

  const grouped = toasts.reduce<Record<string, typeof toasts>>((acc, toast) => {
    const pos = toast.position || "top-right";
    if (!acc[pos]) acc[pos] = [];
    acc[pos].push(toast);
    return acc;
  }, {});

  return (
    <>
      {Object.entries(grouped).map(([position, list]) => (
        <div
          key={position}
          className={`fixed z-50 flex flex-col gap-3 ${positionClasses[position]}`}
        >
          <AnimatePresence>
            {list.map((toast) => (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className={`flex items-center justify-between px-4 py-2 rounded shadow-lg ${typeStyles[toast.type]}`}
              >
                <span className="text-sm font-medium">{toast.message}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ))}
    </>
  );
}
