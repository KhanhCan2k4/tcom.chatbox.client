import ButtonCustom from "@/components/button";
import Input from "@/components/input-custom";
import React, { FC, useRef, useState } from "react";
import { AuthAPI } from "@/apis/AAuth";
import { useRouter } from "next/navigation";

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
      setOtpError("⚠️ Vui lòng nhập OTP!");
      hasError = true;
    } else {
      setOtpError("");
    }

    if (!newPassword) {
      setPasswordError("⚠️ Vui lòng nhập mật khẩu mới!");
      hasError = true;
    } else if (newPassword.length < 8 || newPassword.length > 36) {
      setPasswordError("⚠️ Mật khẩu phải từ 8 đến 36 ký tự!");
      hasError = true;
    } else {
      setPasswordError("");
    }

    if (!confirmPassword) {
      setConfirmPasswordError("⚠️ Vui lòng xác nhận lại mật khẩu!");
      hasError = true;
    } else if (confirmPassword !== newPassword) {
      setConfirmPasswordError("⚠️ Mật khẩu xác nhận không khớp!");
      hasError = true;
    } else {
      setConfirmPasswordError("");
    }

    if (hasError) return;

    try {
      setLoading(true);
      setApiError("");
      const res = await AuthAPI.resetPassword(email, otp, newPassword);
    
     
        setAlertMessage("Đổi mật khẩu thành công!");

        setTimeout(() => {
          setAlertMessage("");
          router.push("/login");
            onClose();
        }, 1500);
    } catch (error) {
      console.error("❌ Reset password failed:", error);
      setApiError("Reset password thất bại. Vui lòng kiểm tra lại OTP hoặc thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      setResending(true);
      setApiError("");
      await AuthAPI.sendOTP(email);
      setResendSuccess(" OTP đã gửi lại thành công!");
    } catch (error) {
      console.error("❌ Resend OTP failed:", error);
      setApiError("Gửi lại OTP thất bại. Vui lòng thử lại sau.");
    } finally {
      setResending(false);
      setTimeout(() => setResendSuccess(""), 4000);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-neutral-900 z-50">
      <div className="bg-white dark:bg-gray-900 rounded-2xl  w-9/10  p-6  max-w-sm shadow-lg border-1">
        <div className="flex justify-center mb-5 pt-10">
          <img src="/assets/message.png" alt="Message" className="w-24 h-24 " />
        </div>
        <h2 className=" font-bold text-center text-xl  dark:text-white mb-5 ">Reset Password</h2>

        <form ref={formRef} className="space-y-4">
          <div>
            <Input
              type="text"
              placeholder="Enter verification code"
              label="Verification Code"
              name="verificationCode"
            />
            {otpError && <p className="text-yellow-500 text-sm">{otpError}</p>}
            {resendSuccess && <p className="text-green-500 text-sm">{resendSuccess}</p>}
          </div>
          <div>
            <Input
              type="password"
              placeholder="Enter new password"
              label="New Password"
              name="newPassword"
            />
            {passwordError && <p className="text-yellow-500 text-sm">{passwordError}</p>}
          </div>

          <div>
            <Input
              type="password"
              placeholder="Confirm new password"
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
        <div className="fixed bottom-5 right-5 bg-green-500 text-white px-4 py-3 rounded shadow-lg animate-slide-in">
          {alertMessage}
        </div>
      )}
    </div>
  );
};

export default VerificationModal;
