import { modalAddRecipientOpen } from "../modal-add-recipient/modal-add-recipient-open.js";
import { modalChooseRecipientOpen } from "./modal-choose-recipient-open.js";

export function modalChooseRecipientAdd() {
  const chooseRecipientModal = modalChooseRecipientOpen();

  document
    .querySelector(".modal-choose-recipient__footer .modal-add-recipient-open")
    .addEventListener("click", () => chooseRecipientModal.close());

  modalAddRecipientOpen();

  return chooseRecipientModal;
}
