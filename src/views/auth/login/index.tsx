import React from "react";
import Button from "@/components/button";
import Input from "@/components/input-custom";
import LinkCustom from "@/components/link-custom";
import Icons from "@/constants/icons";
import URLS from "@/constants/urls";

function LoginContainer() {
  return (
    <div className="w-full max-w-sm bg-white dark:bg-neutral-900 rounded-xl p-8 space-y-6">
      <h1 className="text-3xl font-semibold text-center dark:text-white">Welcome TCOM</h1>

      <form className="space-y-4">
        <Input type="email" placeholder="Email address" label="Email" />
        <Input type="password" placeholder="Enter your password" label="Password" />
        <Button label="Continue" variant="pill" />
      </form>

      <LinkCustom label="Forgot password?" href={URLS.AUTH.RESET_PASSWORD} />

      <div className="relative flex items-center w-full max-w-sm my-6">
        <div className="flex-1 border-t border-gray-300 dark:border-neutral-700"></div>
        <span className="mx-4 text-gray-500">OR</span>
        <div className="flex-1 border-t border-gray-300 dark:border-neutral-700"></div>
      </div>

      <div className="flex flex-col gap-3">
        <Button label="Continue with Google" icon={<Icons.FcGoogle size={24} />} />
        <Button label="Continue with Github" icon={<Icons.FaGithub size={24} />} />
        <Button label="Continue with Facebook" icon={<Icons.FaFacebook size={24} color="blue" />} />
      </div>
    </div>
  );
}

export default LoginContainer;
