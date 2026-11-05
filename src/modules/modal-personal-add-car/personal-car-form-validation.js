export function personalCarFormValidation() {
  const carBrand = document.getElementById("personal-car-brand");
  const carNumber = document.getElementById("personal-car-number");
  const buttonForm = document.querySelector(
    ".modal-personal-add-car__footer-save",
  );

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
