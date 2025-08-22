import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type TChatMessageProps = {
  role: "user" | "bot";
  label: string;
};

export default function ChatMessage({ role, label }: TChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={`flex flex-col w-full pb-2 ${isUser ? "items-end" : "items-start"}`}>
      {isUser ? (
        <div
          data-multiline={label.length > 100 ? true : undefined}
          className="bg-gray-100 py-1.5 px-4 data-[multiline]:py-3 rounded-[18px] max-w-[70%] dark:bg-[#303030] whitespace-pre-wrap break-words"
        >
          {label}
        </div>
      ) : (
        <div className="py-1.5 px-4 pt-5 pb-10 prose dark:prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{label}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}
