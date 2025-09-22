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
  const handleContinue = async () => {
    if (!email) {
      setError(appText.RESET_PASSWORD_SCREEN.Please_enter_email);
      return;
    }
    setError("");
    try {
      setLoading(true);
      await AuthAPI.sendOTP(email);

      setAlertMessage(appText.RESET_PASSWORD_SCREEN.Otp_sent_success);
      setTimeout(() => {
        setAlertMessage("");
        setShowVerificationModal(true);
      }, 1500);
    } catch (error) {
      console.error("❌ Gửi OTP thất bại:", error);
      setError(appText.RESET_PASSWORD_SCREEN.Otp_send_failed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center ">
      <div className="w-9/10 max-w-sm bg-white dark:bg-gray-900 rounded-xl p-8 space-y-6 border-gray-100 border shadow-lg min-h-120 ">
        <div className="flex justify-center">
          <img src="/assets/message.png" alt="Message" className="w-20 h-20" />
        </div>
        <div className="max-w-sm mx-auto space-y-6 ">
          <h1 className="text-xl m-0 font-semibold text-center dark:text-white">
            {appText.RESET_PASSWORD_SCREEN.tittel}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            {appText.RESET_PASSWORD_SCREEN.Enter_email_to_get_otp}
          </p>
          <div className="space-y-2">
            <Input
              type="text"
              label={appText.RESET_PASSWORD_SCREEN.Input_your_email}
              className={`w-full px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {error && <p className="text-yellow-500 text-sm">{error}</p>}
          </div>
          <div className="space-y-3">
            <Button
              label={loading ? "Loading..." : "Continue"}
              variant="pill"
              size="lg"
              color="blue"
              onClick={handleContinue}
              disabled={loading}
            />
            <LinkCustom
              href="/login"
              label={appText.RESET_PASSWORD_SCREEN.Back_to_login}
              color="green"
            />
          </div>
          <VerificationModal
            show={showVerificationModal}
            email={email}
            onClose={() => setShowVerificationModal(false)}
          />
        </div>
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
