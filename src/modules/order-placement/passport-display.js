import {
  loadPassportData,
  clearPassportData,
} from "../modal-passport-recipient/passport-storage.js";

const digitsOnly = (value) => value.replace(/\D/g, "");

const maskSeries = (value) => `**${digitsOnly(value).slice(-2)}`;
const maskNumber = (value) => `***${digitsOnly(value).slice(-3)}`;

const toggleElements = (filledBlock, fillButton, hasData) => {
  if (filledBlock) filledBlock.style.display = hasData ? "" : "none";
  if (fillButton) fillButton.style.display = hasData ? "none" : "";
};

export function renderPassportDisplay() {
  const container = document.querySelector(
    ".order-placement__recipient-passport",
  );
  const filledBlock = container?.querySelector(
    ".order-placement__recipient-passport-filled",
  );
  const fillButton = container?.querySelector(
    ".modal-passport-recipient__footer__button",
  );

  const seriesEl = document.querySelector(
    ".order-placement__recipient-passport-series",
  );
  const numberEl = document.querySelector(
    ".order-placement__recipient-passport-number",
  );
  const dateEl = document.querySelector(
    ".order-placement__recipient-passport-issued-date",
  );

  const hiddenSeries = document.querySelector(
    "input[name='recipient_passport_series']",
  );
  const hiddenNumber = document.querySelector(
    "input[name='recipient_passport_number']",
  );
  const hiddenDate = document.querySelector(
    "input[name='recipient_passport_issue_date']",
  );

  const data = loadPassportData();
  if (!data) {
    toggleElements(filledBlock, fillButton, false);
    if (hiddenSeries) hiddenSeries.value = "";
    if (hiddenNumber) hiddenNumber.value = "";
    if (hiddenDate) hiddenDate.value = "";
    return;
  }

  if (seriesEl) seriesEl.textContent = maskSeries(data.series);
  if (numberEl) numberEl.textContent = maskNumber(data.number);
  if (dateEl) dateEl.textContent = data.date;

  if (hiddenSeries) hiddenSeries.value = digitsOnly(data.series);
  if (hiddenNumber) hiddenNumber.value = digitsOnly(data.number);
  if (hiddenDate) hiddenDate.value = data.date;

  toggleElements(filledBlock, fillButton, true);
}

export function bindPassportClearButton() {
  const container = document.querySelector(
    ".order-placement__recipient-passport",
  );
  const deleteButton = container?.querySelector(
    ".order-placement__recipient-passport-filled-change button:last-child",
  );

  deleteButton?.addEventListener("click", (e) => {
    e.preventDefault();
    clearPassportData();
    renderPassportDisplay();
  });
}
