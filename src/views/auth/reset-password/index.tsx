"use client";
import Button from "@/components/button";
import LinkCustom from "@/components/link-custom";
import React, { useState } from "react";
import VerificationModal from "./modal/verificationModal";
import { AuthAPI } from "@/apis/AAuth";
import Input from "@/components/input-custom";
import appText from "@/constants/appText.json";
import LayoutWrapper from "..";

function ResetPasswordContainer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const TEXT = appText.RESET_PASSWORD_SCREEN;
  const handleContinue = async () => {
    // Trim để tránh user nhập khoảng trắng
    const trimmedEmail = email.trim();

    // Kiểm tra rỗng
    if (!trimmedEmail) {
      setError(TEXT.Please_enter_email);
      return;
    }

    // Kiểm tra độ dài
    if (trimmedEmail.length > 255) {
      setError("email too long");
      return;
    }

    // Kiểm tra định dạng email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Email must be a valid email address.");
      return;
    }

    setError("");
    try {
      setLoading(true);
      await AuthAPI.sendOTP(trimmedEmail);

      setAlertMessage(TEXT.Otp_sent_success);
      setTimeout(() => {
        setAlertMessage("");
        setShowVerificationModal(true);
      }, 1500);
    } catch (error: any) {
      setError(error?.response?.data?.message || TEXT.Otp_send_failed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <LayoutWrapper>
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
      </LayoutWrapper>
      {alertMessage && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-3 rounded shadow-lg animate-slide-in">
          {alertMessage}
        </div>
      )}
    </>
  );
}

export default ResetPasswordContainer;
