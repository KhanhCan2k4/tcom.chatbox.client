import ModalCustom from "@/components/modal-custom";
import Link from "next/link";

interface IRequiredLoginModal {
  isOpen: boolean;
}

export default function RequiredLoginModal({ isOpen }: IRequiredLoginModal) {
  return (
    <ModalCustom
      backgroundOverlay="bg-black/80"
      modalBackground="bg-black dark:bg-white"
      backdrop="blur-xl"
      title=""
      onClose={() => {}}
      open={isOpen}
    >
      <div className="px-6 py-3 text-center">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">Welcome to ask TCOM!</h2>
        <p className="text-gray-600 mb-4">Vui lòng đăng nhập để sử dụng dịch vụ.</p>
        <Link
          href="/login"
          className="text-sm font-bold px-4 py-3 rounded-4xl bg-black text-white block"
        >
          Log in
        </Link>
      </div>
    </ModalCustom>
  );
}
