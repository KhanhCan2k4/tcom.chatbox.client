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
  const TEXT = appText.LOGIN_SCREEN;
  const getMe = async () => {
    const res = await LoginAPI.getMe();
    setUser(res.data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;
    const newErrors: { email?: string; password?: string } = {};

    if (!form.email.trim()) {
      newErrors.email = TEXT.Error_email_required;
      hasError = true;
    } else if (form.email.length > 100) {
      newErrors.email = TEXT.Error_email_too_long;
      hasError = true;
    }

    if (!form.password.trim()) {
      newErrors.password = TEXT.Error_password_required;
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
      setError({ apiError: TEXT.Error_login_failed });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex min-h-screen items-center justify-center bg-white dark:bg-neutral-900 px-4">
      <div className="w-full sm:w-3/4 md:w-2/3 lg:w-2/5 xl:w-1/4 mx-auto bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 py-10 border border-gray-200 shadow-lg flex flex-col justify-center">
        <div className="flex items-center justify-center">
          <img src="/assets/TcomMainLogo.png" alt="Message" className="w-32 sm:w-40 lg:w-48" />
        </div>
        <div className="flex flex-col items-center space-y-1 mb-3 mt-3">
          <h1 className="text-2xl sm:text-3xl font-semibold text-center text-black dark:text-white">
            {TEXT.Title}
          </h1>
          <h2 className="text-sm sm:text-base text-center text-gray-900 dark:text-gray-300">
            {TEXT.Welcome_subtitle}
          </h2>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <InputCustom
              type="email"
              placeholder={TEXT.Enter_your_email}
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full h-12 sm:h-14 px-4 py-2.5 border rounded-3xl dark:bg-gray-900 ${
                error.email ? "border-yellow-500" : "border-gray-300"
              }`}
            />
            {error.email && <p className="text-yellow-500 text-sm">{error.email}</p>}
          </div>
          <div>
            <InputCustom
              type="password"
              placeholder={TEXT.Enter_your_password}
              label="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className={`w-full h-12 sm:h-14 px-4 border rounded-3xl dark:bg-gray-900 ${
                error.password ? "border-yellow-500" : "border-gray-300"
              }`}
            />
            {error.password && <p className="text-yellow-500 text-sm">{error.password}</p>}
          </div>
          {error.apiError && <p className="text-yellow-500 text-sm">{error.apiError}</p>}
          <Button
            label={loading ? "Loading..." : "Login"}
            variant="submit"
            size="lg"
            color="blue"
            disabled={loading}
          />
        </form>
        <div className="flex flex-col sm:flex-row justify-between items-center mt-3 gap-2">
          <LinkCustom href="/" label="Guest experience" color="green" />
          <LinkCustom label="Forgot password?" href={URLS.AUTH.RESET_PASSWORD} />
        </div>
      </div>
    </div>
  );
}
export default LoginContainers;
