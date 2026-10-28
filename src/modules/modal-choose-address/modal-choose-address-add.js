import { modalAddAddressOpen } from "../modal-add-address/modal-add-address-open.js";
import { modalChooseAddressOpen } from "./modal-choose-address-open.js";

export function modalChooseAddressAdd() {
  const chooseAddressModal = modalChooseAddressOpen();

  document
    .querySelector(".modal-choose-address__footer .modal-add-address-open")
    ?.addEventListener("click", () => chooseAddressModal.close());

  modalAddAddressOpen();

  return chooseAddressModal;
}
