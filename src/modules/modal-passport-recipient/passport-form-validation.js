import { getDateError } from "./passport-date-validation.js";

const digitsOnly = (value) => value.replace(/\D/g, "");

export function isPassportFormValid({ series, number, date }) {
  const seriesDigits = digitsOnly(series);
  const numberDigits = digitsOnly(number);
  const dateDigits = digitsOnly(date);

  return (
    seriesDigits.length === 4 &&
    numberDigits.length === 6 &&
    dateDigits.length === 8 &&
    getDateError(date, true) === ""
  );
}
