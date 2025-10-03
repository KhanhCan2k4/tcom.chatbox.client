"use client";
import Button from "@/components/button";
import LinkCustom from "@/components/link-custom";
import React, { useState } from "react";

import { AuthAPI } from "@/apis/AAuth";
import Input from "@/components/input-custom";
import { useRouter } from "next/navigation";
import appText from "@/constants/appText.json";
import LayoutWrapper from "..";

function ChangePasswordContainer() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
    global: "",
  });

  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const router = useRouter();

  const TEXT = appText.CHANGE_PASSWORD_SCREEN;

  const validateField = (field: string, value: string) => {
    let message = "";

    switch (field) {
      case "oldPassword":
        if (!value) message = TEXT.Please_enter_all_information;
        else if (value.length < 6 || value.length > 36) message = TEXT.Password_length_invalid;
        break;

      case "newPassword":
        if (!value) message = TEXT.Please_enter_all_information;
        else if (value.length < 6 || value.length > 36) message = TEXT.Password_length_invalid;
        break;

      case "confirmPassword":
        if (!value) message = TEXT.Please_enter_all_information;
        else if (value !== newPassword) message = TEXT.Passwords_do_not_match;
        break;

      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [field]: message }));
    return message === "";
  };

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();

    const isOldValid = validateField("oldPassword", oldPassword);
    const isNewValid = validateField("newPassword", newPassword);
    const isConfirmValid = validateField("confirmPassword", confirmPassword);

    if (!isOldValid || !isNewValid || !isConfirmValid) return;

    try {
      setLoading(true);
      await AuthAPI.changePassword(oldPassword, newPassword);

      setAlertMessage(TEXT.Change_password_success);
      setTimeout(() => {
        setAlertMessage("");
        router.push("/");
      }, 1500);
    } catch (error) {
      console.error("Change password failed:", error);
      setErrors((prev) => ({
        ...prev,
        global: TEXT.Change_password_failed,
      }));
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
        <h1 className="text-2xl sm:text-3xl font-semibold text-center text-black dark:text-white my-5">
          Change Password
        </h1>
      </div>

      <form className="space-y-4" onSubmit={handleContinue}>
        <div>
          <Input
            type="password"
            label={TEXT.Old_password}
            value={oldPassword}
            error={errors.oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            onBlur={() => validateField("oldPassword", oldPassword)}
            className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 
              focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all
              ${errors.oldPassword ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.oldPassword && <p className="text-red-500 text-sm mt-1">{errors.oldPassword}</p>}
        </div>

        <div>
          <Input
            type="password"
            label={TEXT.New_password}
            value={newPassword}
                error={errors.newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            onBlur={() => validateField("newPassword", newPassword)}
            className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 
              focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all
              ${errors.newPassword ? "border-red-500" : "border-gray-300"}`}
          />
          {errors.newPassword && <p className="text-red-500 text-sm mt-1">{errors.newPassword}</p>}
        </div>

        <div>
          <Input
            type="password"
            label={TEXT.Confirm_new_password}
            value={confirmPassword}
                     error={errors.confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onBlur={() => validateField("confirmPassword", confirmPassword)}
            className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 
              focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all
              ${errors.confirmPassword ? "border-red-500 " : "border-gray-300"}`}
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
          )}
        </div>

        {errors.global && <p className="text-red-500 text-sm mt-1">{errors.global}</p>}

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
