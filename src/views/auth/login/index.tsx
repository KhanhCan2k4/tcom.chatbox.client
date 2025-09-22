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
import InputCustom from "@/components/input-custom";

function LoginContainers() {
  const router = useRouter();
  const [form, setForm] = useState<LoginDTO>({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const { setUser } = useUser();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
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
    setLoading(true);
    try {
      const res = await LoginAPI.login(form);

      if (res.data) {
        const tolken = res.data.tokens.accessToken;
        handleLoginSuccess(tolken);
      }
      router.push("/");
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center  ">
      <div className="w-[80%] mx-auto bg-white dark:bg-gray-900 rounded-xl p-6 sm:p-8 space-y-6 border-gray-100 border shadow-lg">
        <div className="flex justify-center">
          <img src="/assets/message.png" alt="Message" className="w-16 h-16 sm:w-20 sm:h-20" />
        </div>
        <h1 className="text-lg sm:text-xl font-semibold text-center dark:text-white">
          Welcome TCOM
        </h1>
        <h2 className="text-sm sm:text-base text-center mb-6 sm:mb-12">
          bạn sẽ trải nghiệm nhiều hơn với Tcom khi đăng nhập!
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <InputCustom
            type="email"
            placeholder="Email address"
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          <InputCustom
            type="password"
            placeholder="Enter your password"
            label="Password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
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
