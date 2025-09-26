import ButtonCustom from "@/components/button";
import Input from "@/components/input-custom";
import React, { FC, useRef, useState } from "react";
import { AuthAPI } from "@/apis/AAuth";
import { useRouter } from "next/navigation";
import appText from "@/constants/appText.json";
import LinkCustom from "@/components/link-custom";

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
  const TEXT = appText.RESET_PASSWORD_VERIFICATIONMODAL;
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
      setOtpError(TEXT.Please_enter_otp);
      hasError = true;
    } else {
      setOtpError("");
    }

    if (!newPassword) {
      setPasswordError(TEXT.Please_enter_new_password);
      hasError = true;
    } else if (newPassword.length < 8 || newPassword.length > 36) {
      setPasswordError(TEXT.Password_length_invalid);
      hasError = true;
    } else {
      setPasswordError("");
    }

    if (!confirmPassword) {
      setConfirmPasswordError(TEXT.Confirm_new_password);
      hasError = true;
    } else if (confirmPassword !== newPassword) {
      setConfirmPasswordError(TEXT.Confirm_password_not_match);
      hasError = true;
    } else {
      setConfirmPasswordError("");
    }

    if (hasError) return;

    try {
      setLoading(true);
      setApiError("");
      const res = await AuthAPI.resetPassword(email, otp, newPassword);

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
    <div className="fixed inset-0 flex items-center justify-center min-h-screen w-full bg-white dark:bg-neutral-900 z-50 px-4">
      <div className="w-full sm:w-3/4 md:w-2/3 lg:w-2/5 xl:w-1/4 py-10 bg-white dark:bg-gray-900 rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200 flex flex-col justify-center">
        <div className="flex items-center justify-center">
          <img src="/assets/TcomMainLogo.png" alt="Message" className="w-32 sm:w-40 lg:w-48" />
        </div>
        <h2 className="font-bold text-center text-xl sm:text-2xl dark:text-white mb-3 mt-4">
          Reset Password
        </h2>
        <form ref={formRef} className="space-y-4">
          <div>
            <Input
              type="text"
              placeholder={TEXT.Enter_otp}
              label="Verification Code"
              name="verificationCode"
              className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900`}
            />
            {otpError && <p className="text-yellow-500 text-sm">{otpError}</p>}
            {resendSuccess && <p className="text-green-500 text-sm">{resendSuccess}</p>}
          </div>
          <div>
            <Input
              type="password"
              placeholder={TEXT.Enter_new_password}
              label="New Password"
              name="newPassword"
              className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900`}
            />
            {passwordError && <p className="text-yellow-500 text-sm">{passwordError}</p>}
          </div>
          <div>
            <Input
              type="password"
              placeholder={TEXT.Confirm_new_password}
              label="Confirm Password"
              name="confirmPassword"
              className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900`}
            />
            {confirmPasswordError && (
              <p className="text-yellow-500 text-sm">{confirmPasswordError}</p>
            )}
          </div>
          {apiError && <p className="text-yellow-500 text-sm">{apiError}</p>}
          <div className="flex flex-col gap-3 mt-4">
            <div className="flex gap-2 justify-end flex-wrap w-full">
              <div className="flex  justify-end w-full">
                <div className="flex-grow-[2]">
                  <ButtonCustom
                    label={resending ? "Resending..." : "Resend"}
                    onClick={handleResendOTP}
                    variant="color"
                    color="blue"
                    disabled={resending}
                  />
                </div>

                <div className="flex-grow-[8]">
                  <ButtonCustom
                    label={loading ? "Processing..." : "Change Password"}
                    onClick={handleVerify}
                    variant="submit"
                    color="blue"
                    disabled={loading}
                  />
                </div>
              </div>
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
