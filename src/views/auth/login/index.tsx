import React from "react";
import Button from "@/components/button";
import Input from "@/components/input-custom";
import LinkCustom from "@/components/link-custom";
import URLS from "@/constants/urls";

function LoginContainers() {
  return (
    <div className="flex h-screen items-start justify-center pt-36">
      <div className="w-240 max-w-sm bg-white dark:bg-gray-900 rounded-xl p-8 space-y-6 border-gray-100 border  shadow-lg min-h-150   ">
        <div className="flex justify-center">
          <img src="/assets/message.png" alt="Message" className="w-24 h-24" />
        </div>
        <h1 className="text-3xl m-0 font-semibold text-center dark:text-white">Welcome TCOM</h1>
        <h2 className="text-center mb-12">bạn sẽ trãi nghiệm nhiều hơn với Tcom khi đăng nhập!</h2>
        <form className="space-y-4">
          <Input type="email" placeholder="Email address" label="Email" />
          <Input type="password" placeholder="Enter your password" label="Password" />
          <Button label="Continue" variant="pill" size="lg" color="blue" />
        </form>
        <LinkCustom label="Forgot password?" href={URLS.AUTH.RESET_PASSWORD} />
      </div>
    </div>
  );
}

export default LoginContainers;
