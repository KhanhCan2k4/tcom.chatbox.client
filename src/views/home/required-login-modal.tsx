import ModalCustom from "@/components/modal-custom";
import Link from "next/link";

interface IRequiredLoginModal {
  isOpen: boolean;
}

export default function RequiredLoginModal({ isOpen }: IRequiredLoginModal) {
  return (
    <ModalCustom
      backgroundOverlay="bg-black/40"
      modalBackground="bg-[#2f2f2f] dark:bg-white"
      backdrop="blur-xs"
      title=""
      onClose={() => {}}
      open={isOpen}
    >
      <div className="px-6 py-3 text-center">
        <h2 className="text-3xl font-semibold text-white dark:text-gray-800 mb-4">
          Welcome to ask TCOM!
        </h2>
        <p className="dark:text-gray-600 text-gray-200 mb-4">
          Vui lòng đăng nhập để sử dụng dịch vụ.
        </p>
        <Link
          href="/login"
          className="text-sm font-bold px-4 py-3 rounded-4xl dark:bg-black bg-white dark:text-white text-black block"
        >
          Log in
        </Link>
      </div>
    </ModalCustom>
  );
}
