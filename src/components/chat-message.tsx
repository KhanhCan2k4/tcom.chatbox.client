import { Role } from "@/constants/enum";
import { TChatMessageProps } from "@/constants/types";
import { useToast } from "@/providers/toast-provider";
import Image from "next/image";
import React from "react";
import { IoCopyOutline } from "react-icons/io5";
import { MdError } from "react-icons/md";
import { SiReactquery } from "react-icons/si";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import TcomLogo from "../../public/assets/tcom_logo.png";

export default function ChatMessage({ role, label, isComplated, error }: TChatMessageProps) {
  const isUser = role === Role.User;
  const { addToast } = useToast();
  console.log("aaa-----", label);
  const handleCopy = async () => {
    try {
      if (navigator && navigator.clipboard) {
        await navigator.clipboard.writeText(label);
        addToast({
          message: "Copied to clipboard",
          position: "top-center",
        });
      }
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };
  return (
    <div className={`flex flex-col pb-2 ${isUser ? "items-end" : "items-start"}`}>
      {isUser ? (
        <div
          data-multiline={label.length > 100 ? true : undefined}
          className=" bg-gray-100 py-1.5 px-4 data-[multiline]:py-3 rounded-[18px] max-w-[70%] dark:bg-[#303030] whitespace-pre-wrap break-words"
        >
          {label}
        </div>
      ) : (
        <div className="md:pr-4 pb-5 prose dark:prose-invert max-w-none flex items-start dark:text-white text-black">
          {/*  */}
          <div className="w-10 mr-5 pt-5">
            <div className="relative flex items-center justify-center w-10 h-10">
              {!isComplated ? (
                <>
                  <div
                    className={`absolute px-[1px] inset-0 border-2 mr-auto dark:border-t-white border-t-black border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin`}
                  ></div>
                  <Image src={TcomLogo} width={30} alt="TCOM LOGO" />
                </>
              ) : (
                <Image
                  src={TcomLogo}
                  width={30}
                  alt="TCOM LOGO"
                  className="mr-auto px-[1px] animate-[zoom-rotate_0.5s_ease-in-out_forwards]"
                />
              )}
            </div>
          </div>

          {/* content */}

          <div className="w-full relative mt-2 group dark:text-white text-black">
            {/* success */}
            {!error ? (
              <>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {!label ? "Juc a sec..." : label}
                </ReactMarkdown>
                {/* toolbar */}
                {isComplated && (
                  <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={handleCopy}
                      className="cursor-pointer w-8 h-8 rounded-full dark:hover:bg-[#303030] hover:bg-gray-100 flex items-center justify-center"
                    >
                      <IoCopyOutline size={20} />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="px-5 rounded-xl text-red-500 dark:bg-[#2b2320] flex gap-2 items-center">
                <MdError />
                <p>{error}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
