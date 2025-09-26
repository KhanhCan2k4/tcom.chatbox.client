import React from "react";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <div className="w-full flex min-h-screen items-center justify-center bg-white dark:bg-neutral-900 px-4">
      <div className="w-full max-w-sm mx-auto bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 py-10 border border-gray-200 shadow-lg flex flex-col justify-center">
        {children}
      </div>
    </div>
  );
}

export default LayoutWrapper;
