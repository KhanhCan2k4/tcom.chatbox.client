import React from "react";

type ClickButtonProps = {
  label: string;
  onClick?: () => void;
};

export default function ClickButton({ label, onClick }: ClickButtonProps) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
    >
      {label}
    </button>
  );
}
