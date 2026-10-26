import { modalAddCarOpen } from "../modal-add-car/modal-add-car-open.js";
import { modalChooseCarOpen } from "./modal-choose-car-open.js";

export function modalChooseCarAdd() {
  const chooseCarModal = modalChooseCarOpen();

  document
    .querySelector(".modal-choose-car__footer .modal-add-car-open")
    ?.addEventListener("click", () => chooseCarModal.close());

  modalAddCarOpen();

  return chooseCarModal;
}
