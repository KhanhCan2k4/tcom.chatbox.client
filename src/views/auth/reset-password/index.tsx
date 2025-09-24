"use client";
import Button from "@/components/button";
import LinkCustom from "@/components/link-custom";
import React, { useState } from "react";
import VerificationModal from "./modal/verificationModal";
import { AuthAPI } from "@/apis/AAuth";
import Input from "@/components/input-custom";
import appText from "@/constants/appText.json";

function ResetPasswordContainer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const TEXT = appText.RESET_PASSWORD_SCREEN;
  const handleContinue = async () => {
    if (!email) {
      setError(TEXT.Please_enter_email);
      return;
    }
    setError("");
    try {
      setLoading(true);
      await AuthAPI.sendOTP(email);

      setAlertMessage(TEXT.Otp_sent_success);
      setTimeout(() => {
        setAlertMessage("");
        setShowVerificationModal(true);
      }, 1500);
    } catch (error) {
      console.error("❌ Gửi OTP thất bại:", error);
      setError(TEXT.Otp_send_failed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="w-[85%] mx-auto bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 space-y-6 border-gray-100 border shadow-lg">
        <img src="/assets/TcomMainLogo.png" alt="Message" className="w-36 mb-12 items-start" />
        <div className="flex flex-col items-center space-y-1">
          <h1 className="text-3xl font-semibold text-center text-blue-700 dark:text-white">
            {TEXT.title}
          </h1>
          <h2 className="text-sm sm:text-base text-center text-gray-900 dark:text-gray-300">
            {TEXT.Enter_email_to_get_otp}
          </h2>
        </div>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleContinue();
          }}
        >
          <div>
            <Input
              type="text"
              label={TEXT.Input_your_email}
              className={`w-full px-2 py-2 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300 h-14"
              }`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {error && <p className="text-yellow-500 text-sm">{error}</p>}
          </div>
          <Button
            label={loading ? "Loading..." : "Continue"}
            variant="pill"
            size="lg"
            color="blue"
            disabled={loading}
          />
        </form>
        <div className="flex justify-center">
          <LinkCustom href="/login" label={TEXT.Back_to_login} color="green" />
        </div>
        <VerificationModal
          show={showVerificationModal}
          email={email}
          onClose={() => setShowVerificationModal(false)}
        />
      </div>
      {alertMessage && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-3 rounded shadow-lg animate-slide-in">
          {alertMessage}
        </div>
      )}
    </div>
  );
}

export default ResetPasswordContainer;
