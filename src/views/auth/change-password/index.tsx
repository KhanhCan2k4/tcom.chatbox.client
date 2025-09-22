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

  const handleContinue = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      setError(appText.CHANGE_PASSWORD_SCREEN.Please_enter_all_information);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(appText.CHANGE_PASSWORD_SCREEN.Passwords_do_not_match);
      return;
    }

    setError("");
    try {
      setLoading(true);
      await AuthAPI.changePassword(oldPassword, newPassword);

      setAlertMessage(appText.CHANGE_PASSWORD_SCREEN.Change_password_success);

      setTimeout(() => {
        setAlertMessage("");
        router.push("/");
      }, 1500);
    } catch (error) {
      console.error("❌ Change password failed:", error);
      setError(appText.CHANGE_PASSWORD_SCREEN.Change_password_failed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-[100%] items-center justify-center ">
      <div className=" w-[90%]  sm:w-[70%] md:w-[50%] lg:w-[30%] xl:w-[20%] bg-white dark:bg-gray-900 rounded-xl p-8 space-y-6 border-gray-100 border shadow-lg min-h-120">
        <div className="flex justify-center">
          <img src="/assets/message.png" alt="Message" className="w-22 h-22" />
        </div>
        <div className=" mx-auto space-y-6 ">
          <h1 className="text-xl m-0 font-semibold text-center dark:text-white ">
            {appText.CHANGE_PASSWORD_SCREEN.tittel}
          </h1>
          <div className="space-y-6 ">
            <Input
              type="password"
              label={appText.CHANGE_PASSWORD_SCREEN.Old_password}
              className={`w-full px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
            <Input
              type="password"
              label={appText.CHANGE_PASSWORD_SCREEN.New_password}
              className={`w-full px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <Input
              type="password"
              label={appText.CHANGE_PASSWORD_SCREEN.Confirm_new_password}
              className={`w-full px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {error && <p className="text-yellow-500 text-sm">{error}</p>}
          </div>
          <div className="space-y-3">
            <Button
              label={loading ? "Processing..." : "Continue"}
              variant="pill"
              color="blue"
              size="lg"
              onClick={handleContinue}
              disabled={loading}
            />
            <LinkCustom href="/" label="Back " color="green" />
          </div>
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

export default ChangePasswordContainer;
