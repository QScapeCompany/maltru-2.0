const STORAGE_KEY = "recipientPassport";

export function loadPassportData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function savePassportData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function clearPassportData() {
  localStorage.removeItem(STORAGE_KEY);
}

export function fillPassportModalInputs() {
  const data = loadPassportData();
  if (!data) return;

  const seriesInput = document.querySelector("#recipient-passport-series");
  const numberInput = document.querySelector("#recipient-passport-number");
  const dateInput = document.querySelector("#recipient-issue-date");

  if (seriesInput) seriesInput.value = data.series;
  if (numberInput) numberInput.value = data.number;
  if (dateInput) dateInput.value = data.date;
}
