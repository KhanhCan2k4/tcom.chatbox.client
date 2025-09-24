"use client";
import Button from "@/components/button";
import LinkCustom from "@/components/link-custom";
import React, { useState } from "react";

import { AuthAPI } from "@/apis/AAuth";
import Input from "@/components/input-custom";
import { useRouter } from "next/navigation";
import appText from "@/constants/appText.json";

function ChangePasswordContainer() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [alertMessage, setAlertMessage] = useState("");
  const TEXT = appText.CHANGE_PASSWORD_SCREEN;
  const handleContinue = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      setError(TEXT.Please_enter_all_information);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(TEXT.Passwords_do_not_match);
      return;
    }

    setError("");
    try {
      setLoading(true);
      await AuthAPI.changePassword(oldPassword, newPassword);

      setAlertMessage(TEXT.Change_password_success);

      setTimeout(() => {
        setAlertMessage("");
        router.push("/");
      }, 1500);
    } catch (error) {
      console.error("❌ Change password failed:", error);
      setError(TEXT.Change_password_failed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-[90%] h-screen items-center justify-center">
      <div className=" mx-auto bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 space-y-6 border-gray-100 border shadow-lg">
        <img src="/assets/TcomMainLogo.png" alt="Message" className="w-36 mb-12 items-start" />
        <div className="flex flex-col items-center space-y-1">
          <h1 className="text-3xl font-semibold text-center text-blue-700 dark:text-white">
            Change Password
          </h1>
          <h2 className="text-sm sm:text-base text-center text-gray-900 dark:text-gray-300">
            Please enter your current and new password
          </h2>
        </div>
        <form className="space-y-4" onSubmit={handleContinue}>
          <div>
            <Input
              type="password"
              label={TEXT.Old_password}
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className={`w-full h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
            />
          </div>
          <div>
            <Input
              type="password"
              label={TEXT.New_password}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className={`w-full h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
            />
          </div>
          <div>
            <Input
              type="password"
              label={TEXT.Confirm_new_password}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`w-full h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
            />
          </div>

          {error && <p className="text-yellow-500 text-sm">{error}</p>}

          <Button
            label={loading ? "Processing..." : "Continue"}
            variant="pill"
            size="lg"
            color="blue"
            disabled={loading}
          />
        </form>
        <div className="flex justify-start">
          <LinkCustom href="/" label="Back" color="green" />
        </div>
        {alertMessage && (
          <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-3 rounded shadow-lg animate-slide-in">
            {alertMessage}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChangePasswordContainer;
