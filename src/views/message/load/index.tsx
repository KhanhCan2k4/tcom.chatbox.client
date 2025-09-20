"use client";
import React from "react";
import { motion } from "framer-motion";
import Icons from "@/constants/icons";

export default function LoadContainer() {
  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl
                   bg-gray-100 dark:bg-gray-800 shadow-sm"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex items-center justify-center w-16 h-16 rounded-full 
                     bg-blue-100 dark:bg-blue-900/40"
        >
          <Icons.TbMessageChatbot className="w-8 h-8 text-blue-500 dark:text-blue-400" />
        </motion.div>

        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Select a chat</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Start messaging by choosing a conversation
          </p>
        </div>
      </motion.div>
    </div>
  );
}
