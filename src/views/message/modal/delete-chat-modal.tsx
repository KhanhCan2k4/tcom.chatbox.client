import { ChatAPI } from "@/apis/Achat";
import ButtonCustom from "@/components/button";
import ModalCustom from "@/components/modal-custom";
import { IModal } from "@/constants/interface";
import MODAL_TYPES from "@/constants/modal-type";
import React, { useState } from "react";

type TDeleteChatModalProps = {
  modal: IModal | null;
  setModal: React.Dispatch<React.SetStateAction<IModal | null>>;
};

export default function DeleteChatModal({ modal, setModal }: TDeleteChatModalProps) {
  return (
    <>
      {modal?.content && modal?.type === MODAL_TYPES.DELETE && (
        <ModalCustom
          title={modal.content?.title}
          description={modal.content.description}
          size="lg"
          open
          onClose={() => setModal(null)}
        >
          <div className="flex justify-end gap-2 mt-6">
            <ButtonCustom
              color="gray"
              label="Cancel"
              variant="outline"
              onClick={() => setModal(null)}
            />
            <ButtonCustom
              color="red"
              label="Delete"
              variant="outline"
              onClick={() => modal.onConfirm?.()}
            />
          </div>
        </ModalCustom>
      )}
    </>
  );
}
