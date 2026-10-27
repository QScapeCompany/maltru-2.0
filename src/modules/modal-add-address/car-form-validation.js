export function carFormValidation() {
  const carBrand = document.getElementById("recipient-car-brand");
  const carNumber = document.getElementById("recipient-car-number");
  const buttonForm = document.querySelector(".modal-add-address__footer-save");

  if (!carBrand || !carNumber || !buttonForm) return;

  const updateButton = () => {
    const isValid =
      carBrand.value.trim().length > 0 && carNumber.value.trim().length > 0;

    buttonForm.classList.toggle("btn-green", isValid);
    buttonForm.classList.toggle("btn-green-disabled", !isValid);
    buttonForm.disabled = !isValid;
  };

  carBrand.addEventListener("input", updateButton);
  carNumber.addEventListener("input", updateButton);

  updateButton();
}
