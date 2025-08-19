import React from "react";
import { FaArrowUp } from "react-icons/fa6";

type QuestionInputProps = {
  placeholder: string;
  onChange?: (value: string) => void;
};

export default function QuestionInput({ placeholder, onChange }: QuestionInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) onChange(e.target.value);
  };
  return (
    <div className="flex gap-5 bg-[#303030] py-3 px-4 rounded-full border border-gray-300/20 w-[80%]">
      <input
        type="text"
        placeholder={placeholder}
        onChange={handleChange}
        className="w-full ml-3 outline-none"
      />
      <button className="rounded-full p-2.5 cursor-pointer bg-white">
        <FaArrowUp className="text-black" />
      </button>
    </div>
  );
}
