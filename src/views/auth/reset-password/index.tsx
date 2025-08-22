"use client";
import Button from "@/components/button";
import Input from "@/components/input-custom";
import LinkCustom from "@/components/link-custom";
import URLS from "@/constants/urls";
import React, { useState } from "react";

function ResetPasswordContainer() {
  const [showModal, setShowModal] = useState(false);

  const handleContinue = () => {
    setShowModal(true);
  };

  const handleSubmitCode = (e: React.FormEvent) => {
    e.preventDefault();
    setShowModal(false);
  };

  return (
    <div className="max-w-sm mx-auto space-y-6 p-6">
      <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
        Reset Password
      </h1>
      <p className="text-gray-600 dark:text-gray-300 text-center">
        Click <strong>"Continue"</strong> to reset your password for{" "}
        <span className="font-medium text-black dark:text-gray-100">chien@gmail.com</span>.
      </p>
      <div className="space-y-3">
        <Button label="Continue" variant="pill" onClick={handleContinue} />
        <LinkCustom href={URLS.AUTH.LOGIN} label="Back to login" color="green" />
      </div>
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 dark:bg-black/70 z-50 transition-opacity duration-300 ease-out">
          <div
            className="absolute bg-white dark:bg-neutral-800 
              rounded-2xl p-6 w-[90%] max-w-sm space-y-4 shadow-lg
              transform transition-transform duration-300 ease-out scale-90 opacity-0
              animate-modal-in"
          >
            <h2 className="text-xl font-bold text-center text-gray-900 dark:text-white">
              Enter Code
            </h2>
            <form onSubmit={handleSubmitCode} className="space-y-4">
              <Input type="text" placeholder="Enter verification code" label="Verification code" />
              <div className="flex gap-3">
                <Button label="Cancel" onClick={() => setShowModal(false)} />
                <Button label="Verify" variant="pill" color="green" />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResetPasswordContainer;
