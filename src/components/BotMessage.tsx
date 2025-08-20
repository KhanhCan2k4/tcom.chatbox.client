import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type TBotMessageProps = {
  label: string;
};

export default function BotMessage({ label }: TBotMessageProps) {
  return (
    <div className="flex flex-col w-full items-start pb-2">
      <div className="py-1.5 px-4 pt-10 prose dark:prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{label}</ReactMarkdown>
      </div>
    </div>
  );
}
