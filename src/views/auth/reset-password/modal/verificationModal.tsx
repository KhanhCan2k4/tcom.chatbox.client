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
  const [otpError, setOtpError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [apiError, setApiError] = useState("");
  const [resendSuccess, setResendSuccess] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const otp = formData.get("verificationCode") as string;
    const newPassword = formData.get("newPassword") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    let hasError = false;

    if (!otp) {
      setOtpError(appText.RESET_PASSWORD_VERIFICATIONMODAL.Please_enter_otp);
      hasError = true;
    } else {
      setOtpError("");
    }

    if (!newPassword) {
      setPasswordError(appText.RESET_PASSWORD_VERIFICATIONMODAL.Please_enter_new_password);
      hasError = true;
    } else if (newPassword.length < 8 || newPassword.length > 36) {
      setPasswordError(appText.RESET_PASSWORD_VERIFICATIONMODAL.Password_length_invalid);
      hasError = true;
    } else {
      setPasswordError("");
    }

    if (!confirmPassword) {
      setConfirmPasswordError(appText.RESET_PASSWORD_VERIFICATIONMODAL.Confirm_new_password);
      hasError = true;
    } else if (confirmPassword !== newPassword) {
      setConfirmPasswordError(appText.RESET_PASSWORD_VERIFICATIONMODAL.Confirm_password_not_match);
      hasError = true;
    } else {
      setConfirmPasswordError("");
    }

    if (hasError) return;

    try {
      setLoading(true);
      setApiError("");
      const res = await AuthAPI.resetPassword(email, otp, newPassword);

      setAlertMessage(appText.RESET_PASSWORD_VERIFICATIONMODAL.Change_password_success);

      setTimeout(() => {
        setAlertMessage("");
        router.push("/login");
        onClose();
      }, 1500);
    } catch (error) {
      console.error("❌ Reset password failed:", error);
      setApiError(appText.RESET_PASSWORD_VERIFICATIONMODAL.Reset_password_failed);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      setResending(true);
      setApiError("");
      await AuthAPI.sendOTP(email);
      setResendSuccess(appText.RESET_PASSWORD_VERIFICATIONMODAL.Resend_otp_success);
    } catch (error) {
      console.error("❌ Resend OTP failed:", error);
      setApiError(appText.RESET_PASSWORD_VERIFICATIONMODAL.Resend_otp_failed);
    } finally {
      setResending(false);
      setTimeout(() => setResendSuccess(""), 4000);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-neutral-900 z-50">
      <div className="bg-white dark:bg-gray-900 rounded-2xl  w-9/10  p-6  max-w-sm shadow-lg border-gray-200 border-1">
        <div className="flex justify-center mb-5 pt-10">
          <img src="/assets/message.png" alt="Message" className="w-20 h-20 " />
        </div>
        <h2 className=" font-bold text-center text-xl  dark:text-white mb-5 ">Reset Password</h2>

        <form ref={formRef} className="space-y-4">
          <div>
            <Input
              type="text"
              placeholder={appText.RESET_PASSWORD_VERIFICATIONMODAL.Enter_otp}
              label="Verification Code"
              name="verificationCode"
            />
            {otpError && <p className="text-yellow-500 text-sm">{otpError}</p>}
            {resendSuccess && <p className="text-green-500 text-sm">{resendSuccess}</p>}
          </div>
          <div>
            <Input
              type="password"
              placeholder={appText.RESET_PASSWORD_VERIFICATIONMODAL.Enter_new_password}
              label="New Password"
              name="newPassword"
            />
            {passwordError && <p className="text-yellow-500 text-sm">{passwordError}</p>}
          </div>

          <div>
            <Input
              type="password"
              placeholder={appText.RESET_PASSWORD_VERIFICATIONMODAL.Confirm_new_password}
              label="Confirm Password"
              name="confirmPassword"
            />
            {confirmPasswordError && (
              <p className="text-yellow-500 text-sm">{confirmPasswordError}</p>
            )}
          </div>

          {apiError && <p className="text-yellow-500 text-sm">{apiError}</p>}

          <div className="flex flex-col gap-3 mt-5 pb-10">
            <div className="flex gap-2 justify-end">
              <ButtonCustom
                label={resending ? "Resending..." : "Resend "}
                onClick={handleResendOTP}
                variant="outline"
                color="blue"
                disabled={resending}
              />
              <ButtonCustom label="Cancel" onClick={onClose} variant="outline" color="red" />
              <ButtonCustom
                label={loading ? "Processing..." : "Change"}
                onClick={handleVerify}
                variant="outline"
                color="green"
                disabled={loading}
              />
            </div>
          </div>
        </form>
      </div>
      {alertMessage && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-3 rounded shadow-lg animate-slide-in">
          {alertMessage}
        </div>
      )}
    </div>
  );
};

export default VerificationModal;
