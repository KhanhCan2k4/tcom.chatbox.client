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
    <div className="flex min-h-screen w-full items-center justify-center px-4">
      <div className="w-full sm:w-3/4 md:w-2/3 lg:w-2/5 xl:w-1/4 mx-auto bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 py-10 border border-gray-200 shadow-lg flex flex-col justify-center">
        <div className="flex items-center justify-center mb-4">
          <img src="/assets/TcomMainLogo.png" alt="Message" className="w-32 sm:w-40 lg:w-48" />
        </div>
        <div className="flex flex-col items-center space-y-2 mb-4">
          <h1 className="text-2xl sm:text-3xl font-semibold text-center dark:text-white">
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
              className={`w-full px-3 py-2 h-12 sm:h-14 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {error && <p className="text-yellow-500 text-sm mt-1">{error}</p>}
          </div>
          <Button
            label={loading ? "Loading..." : "Continue"}
            variant="submit"
            size="lg"
            color="blue"
            disabled={loading}
          />
        </form>
        <div className="flex justify-start mt-4">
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
