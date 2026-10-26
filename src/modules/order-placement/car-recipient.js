const STORAGE_KEY = "selectedCar";

const getCurrentBlock = () =>
  document.querySelector(".order-placement__car-current");

const getNewBlock = () => document.querySelector(".order-placement__car-new");

function renderSelectedCar(car) {
  const current = getCurrentBlock();
  const fresh = getNewBlock();

  if (!current || !fresh) return;

  if (!car) {
    current.style.display = "none";
    fresh.style.display = "";
    return;
  }

  const nameEl = current.querySelector(".order-placement__car-current-name");
  const numberEl = current.querySelector(
    ".order-placement__car-current-number",
  );

  if (nameEl) nameEl.textContent = car.nameBrand;
  if (numberEl) numberEl.textContent = car.stateNumber;

  current.style.display = "";
  fresh.style.display = "none";
}

function loadSelectedCar() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function initSelectedCar() {
  renderSelectedCar(loadSelectedCar());
}

export function saveSelectedCar(car) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(car));
  renderSelectedCar(car);
}

export function clearSelectedCar() {
  window.localStorage.removeItem(STORAGE_KEY);
  renderSelectedCar(null);
}
