const validationRules = {
  phone: {
    required: true,
    validate: (value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length === 11;
    },
    message: "Введите корректный номер телефона",
  },
  email: {
    required: true,
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message: "Введите корректный email",
  },
  surname: {
    required: true,
    validate: (value) => /^[а-яА-ЯёЁa-zA-Z-]+$/u.test(value.trim()),
    message: "Введите фамилию",
  },
  name: {
    required: true,
    validate: (value) => /^[а-яА-ЯёЁa-zA-Z-]+$/u.test(value.trim()),
    message: "Введите имя",
  },
  patronymic: {
    required: false,
    validate: (value) =>
      value.trim() === "" || /^[а-яА-ЯёЁa-zA-Z-]+$/u.test(value.trim()),
    message: "Введите корректное отчество",
  },
  password: {
    required: true,
    validate: (value) => /^(?=.*[A-Za-zА-Яа-яЁё])(?=.*\d).{6,}$/.test(value),
    message: "Не менее 6 символов: цифры и буквы",
  },
  confirmPassword: {
    required: true,
    validate: (value, formData) =>
      value.length >= 6 && value === formData.password,
    message: "Пароли не совпадают",
  },
};

function getFieldName(input) {
  if (input.classList.contains("phone-input")) return "phone";
  if (input.classList.contains("registration-email")) return "email";
  if (input.classList.contains("registration-surname")) return "surname";
  if (input.classList.contains("registration-name")) return "name";
  if (input.classList.contains("registration-patronymic")) return "patronymic";

  const container = input.closest(".modal-add-recipient__form-item");
  if (!container) return null;

  const label = container.querySelector("label");
  if (!label) return null;

  const labelText = label.textContent.trim();
  if (labelText.includes("Пароль") && !labelText.includes("Подтвердите")) {
    return "password";
  }
  if (labelText.includes("Подтвердите")) return "confirmPassword";

  return null;
}

function getErrorElement(input) {
  const item = input.closest(
    ".registration__form-item, .modal-add-recipient__form-item",
  );
  return item?.querySelector(".error-text");
}

function showError(input, message) {
  const error = getErrorElement(input);
  if (error) error.textContent = message;
  input.classList.add("error");
}

function clearError(input) {
  const error = getErrorElement(input);
  if (error) error.textContent = "";
  input.classList.remove("error");
}

function validateField(input, formData) {
  const fieldName = getFieldName(input);
  if (!fieldName) return true;

  const rule = validationRules[fieldName];
  if (!rule) return true;

  const value = input.value;

  if (rule.required && value.trim() === "") {
    showError(input, rule.message);
    return false;
  }

  if (!rule.validate(value, formData)) {
    showError(input, rule.message);
    return false;
  }

  clearError(input);
  return true;
}

function getPasswordInput(textInputs) {
  return textInputs.find((input) => getFieldName(input) === "password");
}

function updateSubmitButton(form, isValid) {
  const submitButton = form.querySelector(".registration__form-submit");
  if (!submitButton) return;

  submitButton.classList.toggle("btn-green", isValid);
  submitButton.classList.toggle("btn-green-disabled", !isValid);
}

function setCheckboxError(checkbox, hasError) {
  const wrapper = checkbox.closest(".subscribe-newsletter__modifi");
  wrapper?.classList.toggle("error", hasError);
}

function validateForm(form, textInputs, checkboxes) {
  const formData = {
    password: getPasswordInput(textInputs)?.value || "",
  };

  const allInputsValid = textInputs.every((input) =>
    validateField(input, formData),
  );

  let allCheckboxesValid = true;
  checkboxes.forEach((checkbox) => {
    if (!checkbox.checked) {
      setCheckboxError(checkbox, true);
      allCheckboxesValid = false;
    } else {
      setCheckboxError(checkbox, false);
    }
  });

  return allInputsValid && allCheckboxesValid;
}

export function validateRegistration() {
  const form = document.querySelector(".registration__form");
  if (!form) return;

  const submitButton = form.querySelector(".registration__form-submit");
  if (!submitButton) return;

  const textInputs = Array.from(
    form.querySelectorAll(
      '.registration__form-item input:not([type="checkbox"]), .modal-add-recipient__form-item input:not([type="checkbox"])',
    ),
  );
  const checkboxes = Array.from(
    form.querySelectorAll('input[type="checkbox"]'),
  );

  function update() {
    const formData = {
      password: getPasswordInput(textInputs)?.value || "",
    };

    const allInputsValid = textInputs.every((input) =>
      validateField(input, formData),
    );
    const allCheckboxesValid = checkboxes.every((checkbox) => checkbox.checked);

    updateSubmitButton(form, allInputsValid && allCheckboxesValid);
  }

  textInputs.forEach((input) => {
    input.addEventListener("input", () => {
      clearError(input);
      update();
    });

    input.addEventListener("blur", () => {
      const formData = {
        password: getPasswordInput(textInputs)?.value || "",
      };

      validateField(input, formData);
      update();
    });
  });

  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      setCheckboxError(checkbox, !checkbox.checked);
      update();
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateForm(form, textInputs, checkboxes)) return;

    submitButton.disabled = true;
    submitButton.textContent = "Отправка...";

    // Здесь можно добавить отправку формы
    window.console.log("Форма регистрации валидна");
  });

  update();
}
