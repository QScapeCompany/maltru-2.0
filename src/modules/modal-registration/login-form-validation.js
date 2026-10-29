export function modalLoginFormValidation() {
  const loginPassword = document.getElementById("login-password");
  const buttonForm = document.querySelector(
    ".modal-registration__step-login__form-submit",
  );

  if (!loginPassword) return;

  const updateButton = () => {
    const isValid = loginPassword.value.length >= 1;

    buttonForm.classList.toggle("btn-green", isValid);
    buttonForm.classList.toggle("btn-green-disabled", !isValid);
    buttonForm.disabled = !isValid;
  };

  loginPassword.addEventListener("input", updateButton);

  updateButton();
}

export function modalLoginEmailValidation() {
  const emailInput = document.querySelector(".login-email");
  const buttonForm = document.querySelector(
    ".modal-registration__login-block__form-submit",
  );

  if (!emailInput || !buttonForm) return;

  // Простая, но адекватная проверка email
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isValidEmail = (value) => EMAIL_RE.test(value.trim());

  const updateButton = () => {
    const value = emailInput.value;
    const isValid = isValidEmail(value);

    emailInput.classList.toggle("invalid-email", value.length > 0 && !isValid);

    buttonForm.classList.toggle("btn-green", isValid);
    buttonForm.classList.toggle("btn-green-disabled", !isValid);
    buttonForm.disabled = !isValid;
  };

  emailInput.addEventListener("input", updateButton);
  emailInput.addEventListener("blur", updateButton);

  updateButton();
}