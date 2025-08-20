import React from "react";

type TUserMessageProps = {
  label: string;
};

export default function UserMessage({ label }: TUserMessageProps) {
  return (
    <div className="flex flex-col w-full items-end pb-2">
      <div className="bg-gray-100  py-1.5 px-4 rounded-[18px] max-w-[70%] dark:bg-[#303030] whitespace-pre-wrap">
        {label}
      </div>
    </div>
  );
}
