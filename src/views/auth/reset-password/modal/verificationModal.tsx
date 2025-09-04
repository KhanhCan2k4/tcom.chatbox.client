import ButtonCustom from "@/components/button";
import Input from "@/components/input-custom";
import React, { FC, FormEvent } from "react";

interface IVerificationModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit: (code: string) => void;
}

const VerificationModal: FC<IVerificationModalProps> = ({ show, onClose, onSubmit }) => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const code = formData.get("verificationCode") as string;
    onSubmit(code);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 dark:bg-black/70 z-50 transition-opacity duration-300 ease-out">
      <div
        className="absolute bg-white dark:bg-neutral-800 
          rounded-2xl p-6 w-[90%] max-w-sm space-y-4 shadow-lg
          transform transition-transform duration-300 ease-out scale-90 opacity-0
          animate-modal-in"
      >
        <h2 className="text-xl font-bold text-start text-gray-900 dark:text-white">Enter Code</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Enter verification code"
            label="Verification code"
            name="verificationCode"
          />
          <div className="flex gap-3 justify-end">
            <ButtonCustom label="Cancel" onClick={onClose} variant="outline" color="red" />
            <ButtonCustom label="Verify" variant="outline" color="green" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default VerificationModal;
