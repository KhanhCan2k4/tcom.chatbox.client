import ButtonCustom from "@/components/button";
import Input from "@/components/input-custom";
import React, { FC, useRef, useState } from "react";
import { AuthAPI } from "@/apis/AAuth";
import { useRouter } from "next/navigation";
import appText from "@/constants/appText.json";

interface IVerificationModalProps {
  show: boolean;
  email: string;
  onClose: () => void;
}

const VerificationModal: FC<IVerificationModalProps> = ({ show, email, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [otpError, setOtpError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [apiError, setApiError] = useState("");
  const [resendSuccess, setResendSuccess] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const TEXT = appText.RESET_PASSWORD_VERIFICATIONMODAL;

  const validateField = (name: string, value: string) => {
    let message = "";

    if (name === "verificationCode") {
      if (!value.trim()) {
        message = TEXT.Please_enter_otp;
      } else if (value.length !== 6) {
        message = TEXT.OTP_must_be_6_characters;
      }
      setOtpError(message);
    }

    if (name === "newPassword") {
      if (!value.trim()) {
        message = TEXT.Please_enter_new_password;
      } else if (value.length < 6 || value.length > 36) {
        message = TEXT.Password_length_invalid;
      }
      setPasswordError(message);
    }

    if (name === "confirmPassword") {
      if (!value.trim()) {
        message = TEXT.Confirm_new_password;
      } else if (value !== newPassword) {
        message = TEXT.Confirm_password_not_match;
      }
      setConfirmPasswordError(message);
    }

    return message === "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "verificationCode") setOtp(value);
    if (name === "newPassword") setNewPassword(value);
    if (name === "confirmPassword") setConfirmPassword(value);

    validateField(name, value);
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    validateField(name, value);
  };

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const validOtp = validateField("verificationCode", otp);
    const validPassword = validateField("newPassword", newPassword);
    const validConfirm = validateField("confirmPassword", confirmPassword);

    if (!validOtp || !validPassword || !validConfirm) return;

    try {
      setLoading(true);
      setApiError("");
      await AuthAPI.resetPassword(email, otp, newPassword);

      setAlertMessage(TEXT.Change_password_success);

      setTimeout(() => {
        setAlertMessage("");
        router.push("/login");
        onClose();
      }, 1500);
    } catch (error) {
      console.error("❌ Reset password failed:", error);
      setApiError(TEXT.Reset_password_failed);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      setResending(true);
      setApiError("");
      await AuthAPI.sendOTP(email);
      setResendSuccess(TEXT.Resend_otp_success);
    } catch (error) {
      console.error("❌ Resend OTP failed:", error);
      setApiError(TEXT.Resend_otp_failed);
    } finally {
      setResending(false);
      setTimeout(() => setResendSuccess(""), 4000);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="w-full max-w-sm mx-auto bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 border border-gray-200 shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-700"
        >
          ✕
        </button>

        <div className="flex items-center justify-center">
          <img src="/assets/TcomMainLogo.png" alt="Message" className="w-32 sm:w-40 lg:w-48" />
        </div>
        <h2 className="font-bold text-center text-xl sm:text-2xl dark:text-white my-7">
          Reset Password
        </h2>

        <form className="space-y-4" onSubmit={handleVerify}>
          {/* OTP */}
          <div>
            <Input
              type="text"
              placeholder={TEXT.Enter_otp}
              label="Verification Code"
              name="verificationCode"
              value={otp}
               error={otpError}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                otpError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {otpError && <p className="text-red-500 text-sm">{otpError}</p>}
            {resendSuccess && <p className="text-green-500 text-sm">{resendSuccess}</p>}
          </div>
          <div>
            <Input
              type="password"
              placeholder={TEXT.Enter_new_password}
              label="New Password"
              name="newPassword"
              error={passwordError}
              value={newPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full h-12 sm:h-14 px-4 border rounded-3xl dark:bg-gray-900 ${
                passwordError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {passwordError && <p className="text-red-500 text-sm">{passwordError}</p>}
          </div>
          <div>
            <Input
              type="password"
              placeholder={TEXT.Confirm_new_password}
              label="Confirm Password"
              name="confirmPassword"
              value={confirmPassword}
              error={confirmPasswordError}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full h-12 sm:h-14 px-4 border rounded-3xl dark:bg-gray-900 ${
                confirmPasswordError ? "border-red-500" : "border-gray-300"
              }`}
            />
            {confirmPasswordError && <p className="text-red-500 text-sm">{confirmPasswordError}</p>}
          </div>

          {apiError && <p className="text-red-500 text-sm">{apiError}</p>}

          <div className="flex gap-3 mt-4">
            <ButtonCustom
              label={resending ? "Resending..." : "Resend"}
              onClick={handleResendOTP}
              variant="color"
              color="blue"
              disabled={resending}
            />
            <ButtonCustom
              label={loading ? "Processing..." : "Change Password"}
              variant="submit"
              color="blue"
              disabled={loading}
            />
          </div>
        </form>

        {alertMessage && (
          <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-3 rounded shadow-lg animate-slide-in">
            {alertMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default VerificationModal;
