"use client";

import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

export interface IInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
  inputSize?: "sm" | "md" | "lg";
}

const InputCustom: React.FC<IInputProps> = ({
  label,
  error,
  className,
  type,
  inputSize = "md",
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const sizeClasses: Record<string, string> = {
    sm: "h-10 text-sm leading-[40px] px-3",
    md: "h-12 text-base leading-[48px] px-4",
    lg: "h-14 text-lg leading-[56px] px-5",
  };

  return (
    <div className="relative w-full">
      <input
  {...props}
  type={inputType}
  className={`peer w-full rounded-full
    focus:outline-none focus:ring-2 focus:border-transparent
    dark:bg-neutral-800 dark:text-white
    ${sizeClasses[inputSize]} ${className}
    ${isPassword ? "pr-10" : ""}
    ${
      error
        ? "border-red-500 focus:ring-red-500 placeholder:text-red-400"
        : "border-gray-300 focus:ring-blue-500 placeholder:text-gray-400"
    }
  `}
  placeholder=" " // giữ floating label
/>

      {label && (
      <label
  className={`
    absolute left-4 bg-white px-1 transition-all duration-200 ease-in-out
    pointer-events-none transform
    ${
      error
        ? "text-red-500 peer-focus:text-red-500 peer-placeholder-shown:text-red-500"
        : "text-gray-500 peer-focus:text-blue-500 peer-placeholder-shown:text-gray-400"
    }
    peer-placeholder-shown:top-1/2 
    peer-placeholder-shown:-translate-y-1/2 
    peer-placeholder-shown:text-base
    peer-focus:-top-2
    peer-focus:text-xs 
    peer-focus:-translate-y-0
    peer-[&:not(:placeholder-shown)]:-top-2
    peer-[&:not(:placeholder-shown)]:text-xs
    peer-[&:not(:placeholder-shown)]:-translate-y-0
  `}
>
  {label}
</label>

      )}

      {isPassword && (
        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FiEye className="w-5 h-5" /> : <FiEyeOff className="w-5 h-5" />}
        </button>
      )}

      {/* {error && <p className="mt-1 text-sm text-red-500">{error}</p>} */}
    </div>
  );
};

export default InputCustom;
