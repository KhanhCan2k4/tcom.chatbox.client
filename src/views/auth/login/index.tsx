"use client";
import React, { useEffect, useState } from "react";
import Button from "@/components/button";
import LinkCustom from "@/components/link-custom";
import URLS from "@/constants/urls";
import { LoginDTO } from "@/models/user";
import { LoginAPI } from "@/apis/ALogin";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useUser } from "@/providers/user-provider";
import { TOKEN } from "@/constants/token";
import appText from "@/constants/appText.json";
import InputCustom from "@/components/input-custom";
import LayoutWrapper from "..";

function LoginContainers() {
  const router = useRouter();
  const [form, setForm] = useState<LoginDTO>({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const { setUser } = useUser();
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState<{
    email?: string;
    password?: string;
    apiError?: string;
  }>({});

  const TEXT = appText.LOGIN_SCREEN;
  

  useEffect(() => {
  const token = Cookies.get(TOKEN.ACCESS);
  if (token) {
    router.replace("/"); 
  } else {
    setChecking(false); // chỉ render form nếu không có token
  }
}, [router]);

if (checking) {
  return <div className="flex items-center justify-center h-screen">Loading...</div>;
}
  const validateField = (name: string, value: string) => {
    let message = "";

    if (name === "email") {
      if (!value.trim()) {
        message = TEXT.Error_email_required;
      } else if (value.length > 255) {
        message = TEXT.Error_email_too_long;
      } else if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value)) {
        message = TEXT.Error_email_invalid;
      }
    }

    if (name === "password") {
      if (!value.trim()) {
        message = TEXT.Error_password_required;
      } else if (value.length < 6) {
        message = TEXT.Error_password_too_short;
      } else if (value.length > 36) {
        message = TEXT.Error_password_too_long;
      }
    }

    setError((prev) => ({ ...prev, [name]: message }));
    return message === "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    validateField(name, value);
  };


const handleLoginSuccess = async (token: string) => {
  // console.log("✅ Access Token:", token); // <-- In token ra đây

  Cookies.set(TOKEN.ACCESS, token, {
    expires: 7,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Lax",
    path: "/",
  });

  // Lấy thông tin user sau khi set token
  const res = await LoginAPI.getMe();
  console.log("✅ User info:", res.data); // in luôn user info
  setUser(res.data);
};

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailValid = validateField("email", form.email);
    const passwordValid = validateField("password", form.password);

    if (!emailValid || !passwordValid) return;

    setLoading(true);
    try {
      const res = await LoginAPI.login(form);

      if (res.data) {
        const token = res.data.tokens.accessToken;
        await handleLoginSuccess(token); // ✅ chờ set token + getMe xong
        router.push("/"); // ✅ redirect sau khi user đã set
      }
    } catch (error) {
      console.error("Login failed:", error);
      setError({
        apiError: "Login failed, please check your email or password.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <LayoutWrapper>
      <div className="flex items-center justify-center">
        <img
          src="/assets/TcomMainLogo.png"
          alt="Message"
          className="w-32 sm:w-40 lg:w-48"
        />
      </div>
      <div className="flex flex-col items-center space-y-1 mb-3 mt-3">
        <h1 className="text-2xl sm:text-3xl font-semibold text-center text-black dark:text-white mb-10">
          {TEXT.Title}
        </h1>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Email */}
        <div>
          <InputCustom
            type="email"
            placeholder={TEXT.Enter_your_email}
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
              error.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          {error.email && <p className="text-red-500 text-sm">{error.email}</p>}
        </div>
        {/* Password */}
        <div>
          <InputCustom
            type="password"
            placeholder={TEXT.Enter_your_password}
            label="Password"
            name="password"
            value={form.password}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full h-12 sm:h-14 px-4 border rounded-3xl dark:bg-gray-900 ${
              error.password ? "border-red-500" : "border-gray-300"
            }`}
          />
          {error.password && (
            <p className="w-full text-red-500 text-sm">{error.password}</p>
          )}
        </div>
        {error.apiError && (
          <p className="w-full text-red-500 text-sm">{error.apiError}</p>
        )}

        <Button
          label={loading ? "Loading..." : "Login"}
          variant="submit"
          size="lg"
          color="blue"
          disabled={loading}
        />
      </form>

      <div className="flex flex-col sm:flex-row justify-between items-center mt-3 gap-2">
        <LinkCustom href="/" label="Try Without Login" color="green" />
        <LinkCustom label="Forgot password?" href={URLS.AUTH.RESET_PASSWORD} />
      </div>
    </LayoutWrapper>
  );
}

export default LoginContainers;
