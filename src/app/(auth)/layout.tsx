import Button from "@/components/Buttton";
import Icons from "@/constants/icons";
import React from "react";

export default function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-screen">
            <h1 className="text-2xl font-bold p-3">
                ASK TCOM
            </h1>
            <div className="mx-auto flex flex-col justify-center items-center">
                {children}
                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white dark:bg-neutral-900 text-gray-500">
                            OR
                        </span>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <Button label="Continute with Google" icon={<Icons.FcGoogle size={24} />} />
                    <Button label="Continute with Github" icon={<Icons.FaGithub size={24} />} />
                    <Button label="Continute with Facebook" icon={<Icons.FaFacebook size={24} color='blue' />} />
                </div>
                <div className="text-xs text-center text-gray-500 mt-6">
                    <a href="#" className="hover:underline">
                        Terms of Use
                    </a>{" "}
                    |{" "}
                    <a href="#" className="hover:underline">
                        Privacy Policy
                    </a>
                </div>
            </div>

        </div>
    );
}
