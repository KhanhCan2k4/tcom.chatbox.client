"use client";
import Button from "@/components/button";
import Input from "@/components/input-custom";
import LinkCustom from "@/components/link-custom";
import URLS from "@/constants/urls";
import React, { useState } from "react";
import VerificationModal from "./modal/verificationModal";

function ResetPasswordContainer() {
  const [showModal, setShowModal] = useState(false);
  const handleContinue = () => setShowModal(true);
  const handleSubmitCode = (code: string) => {
    console.log("Verification code:", code);
    setShowModal(false);
  };
  return (
    <div className="flex h-screen items-start justify-center pt-36">
      <div className="w-240 max-w-sm bg-white dark:bg-gray-900 rounded-xl p-8 space-y-6 border-gray-100 border  shadow-lg min-h-120   ">
        <div className="flex justify-center">
          <img src="/assets/message.png" alt="Message" className="w-24 h-24" />
        </div>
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
            <LinkCustom href="/login" label="Back to login" color="green" />
          </div>
          <VerificationModal
            show={showModal}
            onClose={() => setShowModal(false)}
            onSubmit={handleSubmitCode}
          />
        </div>
      </div>
    </div>
  );
}

export default ResetPasswordContainer;
