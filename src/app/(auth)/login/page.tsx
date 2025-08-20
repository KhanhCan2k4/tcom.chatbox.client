import Button from "@/components/Buttton";
import Link from "next/link";
import React from "react";

export default function Login() {
    return (
        <div className="w-full max-w-sm bg-white dark:bg-neutral-900 rounded-xl p-8 space-y-6">
            <h1 className="text-3xl font-semibold text-center dark:text-white">
                Welcome TCOM
            </h1>

            <form className="space-y-4">
                <input
                    type="email"
                    placeholder="Email address"
                    className="w-full px-4 py-3 border rounded-full border-gray-300 dark:bg-neutral-800 dark:text-white"
                />
                <Button label='Continute' variant="pill" />
            </form>

            <span className="flex gap-2 justify-center">Don't have an account? <Link href={'/register'} className="text-blue-600">Sign up</Link></span>
        </div>
    );
}
