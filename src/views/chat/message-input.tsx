import React, { useEffect, useRef, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

type TMessageInputProps = {
  placeholder: string;
  onSend?: (value: string) => void;
};

export default function QuestionInput({ placeholder, onSend }: TMessageInputProps) {
  const [value, setValue] = useState("");
  const textbox = useRef<HTMLTextAreaElement>(null);
  const MAX_HEIGHT = 200;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
  };

  const handleSend = () => {
    if (!value.trim()) return;
    if (onSend) onSend(value);
    setValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  function adjustHeight() {
    if (textbox.current) {
      textbox.current.style.maxHeight = `${MAX_HEIGHT}px`;
      textbox.current.style.height = `${15}px`;
      textbox.current.style.height = `${textbox.current.scrollHeight}px`;
    }
  }

  useEffect(adjustHeight, [value]);

  return (
    <div className="flex flex-col items-end gap-3 bg-white dark:bg-[#303030] py-3 px-4 rounded-[28px] border border-gray-300 shadow-sm dark:border-gray-300/20 w-[70%]">
      <textarea
        ref={textbox}
        placeholder={placeholder}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="w-full h-[24px] ml-3 outline-none resize-none"
      />
      <button
        onClick={handleSend}
        className="rounded-full p-2.5 cursor-pointer bg-black drak:bg-white"
      >
        <FaArrowUp className="text-white dark:text-black" />
      </button>
    </div>
  );
}
