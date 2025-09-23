"use client";
import React, { useState } from "react";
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

function LoginContainers() {
  const router = useRouter();
  const [form, setForm] = useState<LoginDTO>({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const { setUser } = useUser();
  const [error, setError] = useState<{
    email?: string;
    password?: string;
    apiError?: string;
  }>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError({ ...error, [e.target.name]: "" });
  };
  const handleLoginSuccess = (token: string) => {
    getMe();
    Cookies.set(TOKEN.ACCESS, token, {
      expires: 7,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
    });
  };

  const getMe = async () => {
    const res = await LoginAPI.getMe();
    setUser(res.data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;
    const newErrors: { email?: string; password?: string } = {};

    if (!form.email.trim()) {
      newErrors.email = appText.LOGIN_SCREEN.Error_email_required;
      hasError = true;
    } else if (form.email.length > 100) {
      newErrors.email = appText.LOGIN_SCREEN.Error_email_too_long;
      hasError = true;
    }

    if (!form.password.trim()) {
      newErrors.password = appText.LOGIN_SCREEN.Error_password_required;
      hasError = true;
    }

    if (hasError) {
      setError(newErrors);
      return;
    }

    setLoading(true);
    try {
      const res = await LoginAPI.login(form);

      if (res.data) {
        const token = res.data.tokens.accessToken;
        handleLoginSuccess(token);
        router.push("/");
      }
    } catch (error) {
      console.error("Login failed:", error);
      setError({ apiError: appText.LOGIN_SCREEN.Error_login_failed });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="w-[80%] mx-auto bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 space-y-6 border-gray-100 border shadow-lg">
        <div className="flex justify-center">
          <img src="/assets/message.png" alt="Message" className="w-16 h-16 sm:w-20 sm:h-20" />
        </div>
        <h1 className="text-lg sm:text-xl font-semibold text-center dark:text-white">
          {appText.LOGIN_SCREEN.Welcome_title}
        </h1>
        <h2 className="text-sm sm:text-base text-center  ">
          {appText.LOGIN_SCREEN.Welcome_subtitle}
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <InputCustom
              type="email"
              placeholder={appText.LOGIN_SCREEN.Enter_your_email}
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error.email ? "border-yellow-500" : "border-gray-300"
              }`}
            />
            {error.email && <p className="text-yellow-500 text-sm">{error.email}</p>}
          </div>
          <div>
            <InputCustom
              type="password"
              placeholder={appText.LOGIN_SCREEN.Enter_your_password}
              label="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error.password ? "border-yellow-500" : "border-gray-300"
              }`}
            />
            {error.password && <p className="text-yellow-500 text-sm">{error.password}</p>}
          </div>
          {error.apiError && <p className="text-yellow-500 text-sm">{error.apiError}</p>}

          <Button
            label={loading ? "Loading..." : "Login"}
            variant="pill"
            size="lg"
            color="blue"
            disabled={loading}
          />
        </form>
        <div className="flex justify-center">
          <LinkCustom label="Forgot password?" href={URLS.AUTH.RESET_PASSWORD} />
        </div>
      </div>
    </div>
  );
}
export default LoginContainers;
