"use client";
import Button from "@/components/button";
import LinkCustom from "@/components/link-custom";
import React, { useEffect, useState } from "react";

import { AuthAPI } from "@/apis/AAuth";
import Input from "@/components/input-custom";
import { useRouter } from "next/navigation";
import appText from "@/constants/appText.json";
import LayoutWrapper from "..";

function ChangePasswordContainer() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [alertMessage, setAlertMessage] = useState("");

  const TEXT = appText.CHANGE_PASSWORD_SCREEN;

  const handleContinue = async (e: { preventDefault: () => void }) => {
    e.preventDefault();

    if (!oldPassword || !newPassword || !confirmPassword) {
      setError("Please enter all information");
      return;
    }

    if (newPassword.length < 6 || newPassword.length > 36) {
      setError("Password must be 6-36 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    try {
      setLoading(true);
      await AuthAPI.changePassword(oldPassword, newPassword);

      setAlertMessage("Password changed successfully");

      setTimeout(() => {
        setAlertMessage("");
        router.push("/");
      }, 1500);
    } catch (error) {
      console.error("Change password failed:", error);
      setError("Password change failed, please check your password and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <LayoutWrapper>
      <div className="flex items-center justify-center">
        <img src="/assets/TcomMainLogo.png" alt="Message" className="w-32 sm:w-40 lg:w-48" />
      </div>
      <div className="flex flex-col items-center space-y-1 mb-3 mt-3">
        <h1 className="text-2xl sm:text-3xl font-semibold text-center text-black dark:text-white">
          Change Password
        </h1>
      </div>
      <form className="space-y-4" onSubmit={handleContinue}>
        <div>
          <Input
            type="password"
            label={TEXT.Old_password}
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 
                      focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all
                      ${error ? "border-yellow-500" : "border-gray-300"}`}
          />
        </div>
        <div>
          <Input
            type="password"
            label={TEXT.New_password}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 
                      focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all
                      ${error ? "border-yellow-500" : "border-gray-300"}`}
          />
        </div>
        <div>
          <Input
            type="password"
            label={TEXT.Confirm_new_password}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 
                      focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all
                      ${error ? "border-yellow-500" : "border-gray-300"}`}
          />
        </div>
        {error && <p className="text-yellow-500 text-sm mt-1">{error}</p>}
        <Button
          label={loading ? "Processing..." : "Submit"}
          variant="submit"
          size="lg"
          color="blue"
          disabled={loading}
        />
      </form>
      <div className="flex justify-start mt-3">
        <LinkCustom
          href="/"
          label="Back"
          color="green"
          className="hover:underline transition-all"
        />
      </div>

      {alertMessage && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg animate-slide-in">
          {alertMessage}
        </div>
      )}
    </LayoutWrapper>
  );
}

export default ChangePasswordContainer;
