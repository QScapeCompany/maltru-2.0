import { isPassportFormValid } from "./passport-form-validation.js";
import {
  savePassportData,
  fillPassportModalInputs,
} from "./passport-storage.js";
import { renderPassportDisplay } from "../order-placement/passport-display.js";

export function passportApplyButton() {
  const modal = document.querySelector(".modal-passport-recipient");
  if (!modal) return;

  const button = modal.querySelector(
    ".modal-add-recipient__footer .btn-green, .modal-add-recipient__footer .btn-green-disabled",
  );
  const seriesInput = modal.querySelector("#recipient-passport-series");
  const numberInput = modal.querySelector("#recipient-passport-number");
  const dateInput = modal.querySelector(".date-input");

  if (!button || !seriesInput || !numberInput || !dateInput) return;

  const updateButton = () => {
    const isValid = isPassportFormValid({
      series: seriesInput.value,
      number: numberInput.value,
      date: dateInput.value,
    });

    button.classList.toggle("btn-green", isValid);
    button.classList.toggle("btn-green-disabled", !isValid);
  };

  const closeModal = () => {
    modal.style.display = "none";
    document.body.style.overflow = "";
  };

  const apply = () => {
    if (!button.classList.contains("btn-green")) return;

    savePassportData({
      series: seriesInput.value,
      number: numberInput.value,
      date: dateInput.value,
    });

    renderPassportDisplay();
    closeModal();
  };

  button.addEventListener("click", apply);

  document.querySelectorAll(".modal-passport-recipient-open").forEach((btn) => {
    btn.addEventListener("click", fillPassportModalInputs);
  });

  [seriesInput, numberInput, dateInput].forEach((input) => {
    input.addEventListener("input", updateButton);
    input.addEventListener("blur", updateButton);
  });

  updateButton();
}
