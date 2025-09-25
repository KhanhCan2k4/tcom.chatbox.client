import ModalCustom from "@/components/modal-custom";

interface IProps {
  isOpen: boolean;
}

export default function AdminSupportModal({ isOpen }: IProps) {
  return (
    <ModalCustom
      title=""
      onClose={() => {}}
      open={isOpen}
      backgroundOverlay="bg-black/40"
      modalBackground="bg-transparent"
      padding={0}
      backdrop="blur-xs"
    >
      <div className="flex items-center gap-3 p-3 bg-[#2f2f2f] dark:bg-white rounded-2xl">
        {/* Spinner */}
        <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <h5 className="text-gray-700 animate-pulse">Pairing you with admin, please wait...</h5>
      </div>
    </ModalCustom>
  );
}
