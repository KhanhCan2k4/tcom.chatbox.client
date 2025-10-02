import { IModalProps } from "@chat-widget/constants/interface";
import { motion, AnimatePresence } from "framer-motion";

export default function ModalCustom({
  title,
  description,
  open,
  size = "md",
  onClose,
  children,
  isLoading = false,
  backdrop,
  modalBackground,
  bottom,
  right,
  left,
  top,
  width,
  padding,
  backgroundOverlay,
  rounded,
}: IModalProps) {
  const sizeMap = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "5xl": "max-w-5xl",
    "2xl": "max-w-2xl",
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`fixed inset-0 z-50 ${backgroundOverlay != undefined ? backgroundOverlay : "bg-black/40"} ${backdrop != undefined ? `backdrop-${backdrop}` : ""}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0" onClick={onClose} />
          <motion.div
            initial={{ y: -40, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{
              top: top,
              right: right,
              bottom: bottom,
              left: left,
              width: width,
            }}
            className={`absolute ${rounded !== undefined ? `rounded-${rounded}` : "rounded-2xl"} ${top === undefined && right === undefined && bottom === undefined && left === undefined ? "top-[50%] left-[50%] translate-[-50%]" : ""} ${modalBackground ? modalBackground : "bg-white dark:bg-gray-800"} w-full ${width != undefined ? `` : sizeMap[size]}`}
          >
            <div className={`${padding != undefined ? padding : "p-6"}`}>
              {isLoading && (
                <div className="bg-black/7 absolute inset-0 m-0 z-20 flex items-center justify-center">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="w-8 h-8 border-3 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
                  </div>
                </div>
              )}
              <h2 className="text-lg font-semibold">{title}</h2>
              {description && <p className="text-sm mt-2">{description}</p>}
              {children && (
                <div className="mt-4" onClick={(e) => e.stopPropagation()}>
                  {children}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
