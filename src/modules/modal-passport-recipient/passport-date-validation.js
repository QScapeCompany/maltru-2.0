const MIN_YEAR = 1900;
const MAX_YEAR = new Date().getFullYear();

const daysInMonth = (year, month) => new Date(year, month, 0).getDate();

export function getDateError(value, isFinal = false) {
  const digits = value.replace(/\D/g, "");
  const day = Number(digits.slice(0, 2));
  const month = Number(digits.slice(2, 4));
  const year = Number(digits.slice(4, 8));

  if (digits.length >= 2 && (day < 1 || day > 31)) {
    return "День должен быть от 1 до 31";
  }

  if (digits.length >= 4 && (month < 1 || month > 12)) {
    return "Месяц должен быть от 1 до 12";
  }

  if (digits.length === 8) {
    if (year > MAX_YEAR) return `Год не может быть больше ${MAX_YEAR}`;
    if (year < MIN_YEAR) return `Год не может быть меньше ${MIN_YEAR}`;
    if (day > daysInMonth(year, month)) {
      return "В этом месяце нет такого дня";
    }
    return "";
  }

  if (isFinal && digits.length > 0) return "Введите дату полностью";

  return "";
}

export function passportDateValidation() {
  const inputs = document.querySelectorAll(
    ".modal-passport-recipient .date-input",
  );

  inputs.forEach((input) => {
    const errorText = input
      .closest(".modal-add-recipient__form-item")
      .querySelector(".error-text");

    const showError = (isFinal) => {
      errorText.textContent = getDateError(input.value, isFinal);
    };

    input.addEventListener("input", () => showError(false));
    input.addEventListener("blur", () => showError(true));
  });
}
