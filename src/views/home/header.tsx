"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useUser } from "@/providers/user-provider";
import TcomLogo from "@assets/tcom_logo.png";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MODES } from "@/constants/conversation-mode";
import ModeItem from "./mode-item";
import Icons from "@/constants/icons";

type HeaderProps = {
  seletedMode?: string;
  onSelectMode?: (key: string) => void;
  chatId?: string;
};

export default function Header({ seletedMode, onSelectMode, chatId }: HeaderProps) {
  const { user } = useUser();
  const [isOpenMode, setIsOpenMode] = useState(false);
  return (
    <header className=" flex justify-between items-center  pl-14 md:pl-3  pr-3 py-3 sticky top-0 z-30 bg-white shadow-xs dark:border-gray-700/40 dark:border-b dark:bg-[#212121]">
      <div className="flex items-center gap-2">
        <Image width={40} height={40} src={TcomLogo} alt="logo" />
        <div>
          <h3 className="font-bold text-lg sm:text-xl">TCOM</h3>
          <div
            className="text-xs dark:text-gray-300 text-gray-500 relative cursor-pointer bg-gray-200 py-1 px-2 rounded-2xl flex items-center"
            onMouseLeave={() => setIsOpenMode(false)}
            onMouseEnter={(!chatId && user && (() => setIsOpenMode(true))) || undefined}
          >
            {isOpenMode && (
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute cursor-pointer top-5 left-0 min-w-80 rounded-xl shadow-xl mb-5 text-start bg-gray-100 overflow-hidden border-1 border-gray-300"
                >
                  <h4 className="text-gray-500 font-bold mb-3 px-4 pt-3">
                    Choose mode conversation
                  </h4>
                  {MODES.map((mode, index) => (
                    <ModeItem
                      key={index}
                      isActice={seletedMode === mode.key}
                      onClick={onSelectMode && (() => onSelectMode(mode.key))}
                      name={mode.name}
                      description={mode.description}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            )}
            {MODES.find((m) => m.key === seletedMode)?.name}
            {!chatId && user && <Icons.ChevronDownIcon className="w-3 h-3 ml-1 " />}
          </div>
        </div>
      </div>
      {!user && (
        <Link
          href="/login"
          className="bg-[#f9f9f9] rounded-2xl text-[#0d0d0d] text-[14px] font-semibold px-3 py-2"
        >
          Log in
        </Link>
      )}
    </header>
  );
}
