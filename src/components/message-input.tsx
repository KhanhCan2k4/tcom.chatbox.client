import React, { useEffect, useRef, useState } from "react";
import Icons from "@/constants/icons";
type TMessageInputProps = {
  placeholder: string;
  isLoadingTyping?: boolean;
  isUserChat?: boolean;
  onSend?: (value: string) => void;
  disabled?: boolean;
};

export default function MessageInput({
  placeholder,
  isLoadingTyping,
  isUserChat,
  onSend,
  disabled = false,
}: TMessageInputProps) {
  const [value, setValue] = useState("");
  const textbox = useRef<HTMLTextAreaElement>(null);
  const [isMultiline, setIsMultiline] = useState(false);
  const MAX_HEIGHT = 200;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
  };

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend?.(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const trimmed = value.trim();
      if (!trimmed) return;
      handleSend();
    }
  };

  function adjustHeight() {
    const lineHeight = 28;
    if (textbox.current) {
      if (!value.trim()) {
        textbox.current.style.height = `${lineHeight}px`;
        setIsMultiline(false);
        return;
      }

      textbox.current.style.maxHeight = `${MAX_HEIGHT}px`;
      textbox.current.style.height = `${textbox.current.scrollHeight}px`;
      textbox.current.style.overflowY =
        textbox.current.scrollHeight > MAX_HEIGHT ? "auto" : "hidden";

      setIsMultiline(textbox.current.scrollHeight > lineHeight);
    }
  }

  useEffect(adjustHeight, [value]);

  useEffect(() => {
    textbox.current?.focus();

    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName.toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      if (textbox.current) {
        textbox.current.focus();
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  return (
    <div
      onClick={() => textbox.current?.focus()}
      className={`relative flex ${
        isMultiline ? "flex-col items-end" : "flex-row items-center"
      } gap-3 bg-white dark:bg-[#303030] ${isUserChat ? "py-1 md:py-2 px-2 md:px-4" : "py-2 md:py-3 px-2 md:px-4"}  rounded-[28px] border border-gray-300 shadow-sm dark:border-gray-300/20 w-full transition-all duration-200 ease-in-out z-10`}
    >
      <textarea
        disabled={disabled}
        ref={textbox}
        value={value}
        placeholder={placeholder}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className={`w-full h-7 ${isUserChat ? "ml-3" : " ml-3"} outline-none resize-none overflow-y-auto transition-all duration-200 ease-in-out`}
      />

      <button
        onClick={handleSend}
        className={`rounded-full cursor-pointer ${isUserChat ? "py-2 md:py-2.5" : "p-2 md:p-2.5"} ${
          isUserChat
            ? ""
            : isLoadingTyping
              ? "bg-[#ececec] dark:bg-[#424242] "
              : "bg-black dark:bg-white"
        }`}
      >
        {isUserChat ? (
          <Icons.IoSendSharp size={20} className="text-blue-500" />
        ) : isLoadingTyping ? (
          <Icons.FaSquare className="dark:text-white text-black" />
        ) : (
          <Icons.FaArrowUp className="text-white dark:text-black" />
        )}
      </button>
    </div>
  );
}
