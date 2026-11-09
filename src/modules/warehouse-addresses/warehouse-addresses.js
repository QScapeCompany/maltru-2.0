import { focusPlacemark, mapInit, setPlacemarks } from "../map/map-init.js";
import { warehouseAddressAccordion } from "./warehouse-address-accordion.js";

function flattenPlacemarks(nestedData) {
  return nestedData.flatMap((group) =>
    group.points.map((point) => ({
      ...point,
      city: group.city,
    })),
  );
}

function escapeHtml(text) {
  if (text === undefined || text === null) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderSelectOptions(root, cities) {
  const optionsContainer = root.querySelector(".select-options");
  const hiddenSelect = root.querySelector(".hidden-select");

  if (!optionsContainer || !hiddenSelect) return;

  optionsContainer.innerHTML = cities
    .map(
      (city, index) =>
        `<div class="option" data-value="${index === 0 ? "all" : escapeHtml(city)}">${escapeHtml(city)}</div>`,
    )
    .join("");

  hiddenSelect.innerHTML = cities
    .map(
      (city, index) =>
        `<option value="${index === 0 ? "all" : escapeHtml(city)}">${escapeHtml(city)}</option>`,
    )
    .join("");
}

function renderItems(root, points) {
  const container = root.querySelector(".warehouse-addresses__items");
  const foundCount = root.querySelector(".warehouse-addresses__found span");

  if (!container) return;

  container.innerHTML = points.map((point) => createItemHtml(point)).join("");

  if (foundCount) {
    foundCount.textContent = String(points.length);
  }
}

function createItemHtml(point) {
  const coords = point.coordinatorsPoint.map(Number).join(",");

  return `
    <div class="warehouse-addresses__item" data-warehouse-id="${escapeHtml(point.id)}">
      <div class="warehouse-addresses__item-header">
        <div class="warehouse-addresses__item-town">
          <p>Склад · ${escapeHtml(point.city)}</p>

          <button class="warehouse-addresses__item-show-more" type="button">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 6.57129L8 10.5713L4 6.57129" stroke-linecap="round" stroke-linejoin="round" stroke="#3B4046"/>
            </svg>
          </button>
        </div>

        <div class="warehouse-addresses__item-data">
          <p>Адрес</p>
          <span>${escapeHtml(point.address)}</span>
        </div>
      </div>

      <div class="warehouse-addresses__item-body">
        <div class="warehouse-addresses__item-datas">
          <div class="warehouse-addresses__item-data">
            <p>График работы</p>
            <span>${escapeHtml(point.schedule)}</span>
          </div>
          <div class="warehouse-addresses__item-data">
            <p>Телефон</p>
            <span>${escapeHtml(point.phone)}</span>
          </div>
          <div class="warehouse-addresses__item-data">
            <p>E-mail</p>
            <span>${escapeHtml(point.email)}</span>
          </div>
          <div class="warehouse-addresses__item-data">
            <p>Контактное лицо</p>
            <span>${escapeHtml(point.contactPerson)}</span>
          </div>
        </div>

        <div class="warehouse-addresses__item-link">
          <a href="https://yandex.ru/maps/?pt=${escapeHtml(coords)}&z=16&l=map" target="_blank" rel="noopener noreferrer">
            Открыть в навигаторе

            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.16675 2.33301H11.6667V5.83301" stroke-width="1.05" stroke="#2D7D3A"/>
              <path d="M11.6667 2.33301L6.41675 7.58301" stroke-width="1.05" stroke="#2D7D3A"/>
              <path d="M10.4999 7.58333V11.0833C10.4999 11.238 10.4385 11.3864 10.3291 11.4958C10.2197 11.6052 10.0713 11.6667 9.91658 11.6667H2.91659C2.76188 11.6667 2.6135 11.6052 2.50411 11.4958C2.39471 11.3864 2.33325 11.238 2.33325 11.0833V4.08333C2.33325 3.92862 2.39471 3.78025 2.50411 3.67085C2.6135 3.56146 2.76188 3.5 2.91659 3.5H6.41658" stroke-width="1.05" stroke="#2D7D3A"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  `;
}

function initCustomSelect(root, onChange) {
  const customSelect = root.querySelector(".custom-select.select-model");
  if (!customSelect) return;

  const header = customSelect.querySelector(".select-header");
  const desktopOptions = customSelect.querySelector(".select-options");
  const hiddenSelect = customSelect.querySelector(".hidden-select");
  const headerSvg = header?.querySelector("svg");

  if (!header || !desktopOptions) return;

  let isOpen = false;

  function applyActiveStyles() {
    header.style.borderColor = "black";
    if (headerSvg) {
      headerSvg.style.transform = "rotate(180deg)";
      headerSvg.style.stroke = "rgba(98, 108, 119, 1)";
    }
  }

  function resetStyles() {
    header.style.borderColor = "rgba(224, 224, 224, 1)";
    if (headerSvg) {
      headerSvg.style.transform = "";
      headerSvg.style.stroke = "#E0E0E0";
    }
  }

  function openDesktop() {
    desktopOptions.style.display = "flex";
    desktopOptions.style.opacity = "1";
    desktopOptions.style.transform = "translateY(0)";
    applyActiveStyles();
    isOpen = true;
  }

  function closeDesktop() {
    desktopOptions.style.display = "none";
    resetStyles();
    isOpen = false;
  }

  function toggleDesktop() {
    if (isOpen) closeDesktop();
    else openDesktop();
  }

  header.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleDesktop();
  });

  desktopOptions.querySelectorAll(".option").forEach((option) => {
    option.addEventListener("click", (e) => {
      e.stopPropagation();
      const value = option.getAttribute("data-value");
      const text = option.textContent;
      const selectedValue = header.querySelector(".selected-value");
      if (selectedValue) selectedValue.textContent = text;
      if (hiddenSelect) hiddenSelect.value = value;
      closeDesktop();
      if (onChange) onChange(value);
    });
  });

  document.addEventListener("click", (e) => {
    if (isOpen && !customSelect.contains(e.target)) {
      closeDesktop();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) {
      closeDesktop();
    }
  });
}

export function initWarehouseAddresses(nestedData) {
  const root = document.querySelector(".warehouse-addresses");
  if (!root) return;

  const allPoints = flattenPlacemarks(nestedData);
  const cities = ["Все города", ...nestedData.map((group) => group.city)];

  renderSelectOptions(root, cities);
  renderItems(root, allPoints);

  let currentPoints = allPoints;

  const accordion = warehouseAddressAccordion(root, {
    onOpen: (id, item, options = {}) => {
      if (options.source !== "marker") {
        focusPlacemark(id);
      }
    },
  });

  initCustomSelect(root, (value) => {
    currentPoints =
      value === "all"
        ? allPoints
        : allPoints.filter((point) => point.city === value);

    renderItems(root, currentPoints);
    setPlacemarks(currentPoints);
    accordion.rebind(root.querySelector(".warehouse-addresses__items"));
  });

  mapInit({
    placemarks: allPoints,
    theme: "warehouse",
    container: "#warehouse-map",
    onPlacemarkClick: (point) => {
      accordion.open(point.id, { source: "marker", scrollIntoView: false });
      accordion.setActive(point.id);
    },
  });
}
