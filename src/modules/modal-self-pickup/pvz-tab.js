export function getActivePvzIndex(root) {
  const tabs = root.querySelectorAll(".modal-self-pickup__choose-delivery-tab");
  const activeTab = root.querySelector(
    ".modal-self-pickup__choose-delivery-tab-active",
  );
  return Array.from(tabs).indexOf(activeTab);
}

export function tabOpenPvz({ root = document, onChange } = {}) {
  const tabButtons = root.querySelectorAll(
    ".modal-self-pickup__choose-delivery-tab",
  );
  const tabContent = root.querySelectorAll(
    ".modal-self-pickup__content-point-delivery",
  );
  let activeTab = 0;

  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove(
        "modal-self-pickup__content-point-delivery-active",
      );
    });

    tabButtons.forEach((button) => {
      button.classList.remove("modal-self-pickup__choose-delivery-tab-active");
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add(
      "modal-self-pickup__content-point-delivery-active",
    );
    tabButtons[index].classList.add(
      "modal-self-pickup__choose-delivery-tab-active",
    );

    activeTab = index;

    if (onChange) onChange(index);
  }

  function init() {
    tabButtons.forEach((button, index) => {
      button.addEventListener("click", () => showTab(index));
    });

    showTab(0);
  }

  return { init, showTab };
}

export function renderPvzResults(
  placemarksByTab,
  { root = document, onCardClick } = {},
) {
  const contentBlocks = root.querySelectorAll(
    ".modal-self-pickup__content-point-delivery",
  );

  contentBlocks.forEach((block, index) => {
    const results = block.querySelector(
      ".modal-self-pickup__content-point-delivery-results",
    );
    const points = placemarksByTab[index] || [];

    results.innerHTML = points
      .map(
        (point) => `
              <div class="modal-self-pickup__content-point-delivery-result" data-point-id="${point.id}">
                <p class="modal-self-pickup__content-point-delivery-result-name">
                  ${point.address}
                </p>

                <p class="modal-self-pickup__content-point-delivery-result-work-time">
                  ${point.schedule}
                </p>

                <p class="modal-self-pickup__content-point-delivery-result-delivery-time">
                  ${point.delivery_time}
                </p>
              </div>`,
      )
      .join("");

    results
      .querySelectorAll(".modal-self-pickup__content-point-delivery-result")
      .forEach((card, cardIndex) => {
        card.addEventListener("click", () => {
          if (onCardClick) onCardClick(points[cardIndex]);
        });
      });
  });
}

const SELECTED_PVZ_KEY = "selectedPvz";

let selectedPvz = null;

export function selectPvzPoint(point, saved, source = "self") {
  document
    .querySelectorAll(
      ".modal-self-pickup__content-point-delivery-result.active",
    )
    .forEach((card) => card.classList.remove("active"));

  const card = document.querySelector(
    `.modal-self-pickup__content-point-delivery-result[data-point-id="${point.id}"]`,
  );

  if (card) card.classList.add("active");

  selectedPvz = saved ?? { point, source };
  window.localStorage.setItem(SELECTED_PVZ_KEY, JSON.stringify(selectedPvz));

  console.log(selectedPvz);
}

export function getSelectedPvz() {
  return selectedPvz;
}

export function clearSelectedPvz() {
  document
    .querySelectorAll(
      ".modal-self-pickup__content-point-delivery-result.active",
    )
    .forEach((card) => card.classList.remove("active"));

  selectedPvz = null;
  window.localStorage.removeItem(SELECTED_PVZ_KEY);
}

export function loadSelectedPvz() {
  const raw = window.localStorage.getItem(SELECTED_PVZ_KEY);
  return raw ? JSON.parse(raw) : null;
}
