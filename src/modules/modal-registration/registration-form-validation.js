export function registrationFormValidation() {
  const registrationPhone = document.getElementById("registration-phone");
  const buttonForm = document.querySelector(".modal-registration__form-submit");

  if (!registrationPhone) return;

  const updateButton = () => {
    const digits = registrationPhone.value.replace(/\D/g, "");
    const isValid = digits.length >= 11;

    buttonForm.classList.toggle("btn-green", isValid);
    buttonForm.classList.toggle("btn-green-disabled", !isValid);
    buttonForm.disabled = !isValid;
  };

  registrationPhone.addEventListener("input", updateButton);

  updateButton();
}
