"use client";
import Button from "@/components/button";
import LinkCustom from "@/components/link-custom";
import React, { useState } from "react";

import { AuthAPI } from "@/apis/AAuth";
import Input from "@/components/input-custom";

function ChangePasswordContainer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");  
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!email) {
      setError(" Vui lòng nhập email!"); 
      return;
    }
    setError(""); 
    try {
      setLoading(true);
      await AuthAPI.sendOTP(email);
      setShowVerificationModal(true);
    } catch (error) {
      console.error("Gửi OTP thất bại:", error);
      setError("Không thể gửi OTP. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center ">
      <div className="w-360 max-w-sm bg-white dark:bg-gray-900 rounded-xl p-8 space-y-6 border-gray-100 border shadow-lg min-h-120">
        <div className="flex justify-center">
          <img src="/assets/message.png" alt="Message" className="w-24 h-24" />
        </div>
        <div className="max-w-sm mx-auto space-y-6 ">
          <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
            Change Password
          </h1>
       
          <div className="space-y-6 ">
            <Input
              type="text"
              label="Input Your Old Password"
              className={`w-full px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              type="text"
              label="Input Your New Password"
              className={`w-full px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
              <Input
              type="text"
              label="Confirm Your New Password"
              className={`w-full px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error ? "border-yellow-500" : "border-gray-300"
              }`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {error && <p className="text-yellow-500 text-sm">{error}</p>}
          </div>
          <div className="space-y-3">
            <Button
              label={loading ? "Đang gửi..." : "Continue"}
              variant="pill"
              onClick={handleContinue}
              disabled={loading}
            />
            <LinkCustom href="/" label="Back " color="green" />
          </div>
         
        </div>
      </div>
    </div>
  );
}

export default ChangePasswordContainer;
