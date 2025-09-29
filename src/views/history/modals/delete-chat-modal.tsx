import ModalCustom from "@/components/modal-custom";

type TProps = {
  onClose: () => void;
  isOpen: boolean;
  onDelete: (id: string) => Promise<void>;
  historyId: string;
};
export default function DeleteChatModal({ isOpen, onClose, onDelete, historyId }: TProps) {
  return (
    <ModalCustom
      backdrop="blur-xs"
      modalBackground="bg-transparent"
      backgroundOverlay="bg-black/50"
      title=""
      padding={0}
      open={isOpen}
      onClose={onClose}
    >
      <div className="rounded-xl bg-gray-100 dark:bg-[#353535] p-5">
        <h3 className="text-xl mb-3">Delete chat ?</h3>
        <p className="mb-3">Once deleted, you cannot recover this chat.</p>
        <div className="flex gap-2 justify-end items-center">
          <button
            onClick={onClose}
            className="bg-[#f9f9f9] rounded-2xl border-1 border-gray-300 text-[#0d0d0d] text-[14px] font-semibold px-3 py-2 cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => onDelete(historyId)}
            className="bg-red-500 rounded-2xl text-white text-[14px] font-semibold px-3 py-2 cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </ModalCustom>
  );
}
