export function tabOpenPvz({ onChange } = {}) {
  const tabButtons = document.querySelectorAll(
    ".modal-self-pickup__choose-delivery-tab",
  );
  const tabContent = document.querySelectorAll(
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

export function renderPvzResults(placemarksByTab, { onCardClick } = {}) {
  const contentBlocks = document.querySelectorAll(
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

let selectedPvz = null;

export function selectPvzPoint(point) {
  document
    .querySelectorAll(
      ".modal-self-pickup__content-point-delivery-result.active",
    )
    .forEach((card) => card.classList.remove("active"));

  const card = document.querySelector(
    `.modal-self-pickup__content-point-delivery-result[data-point-id="${point.id}"]`,
  );
  if (card) card.classList.add("active");

  const price = document.querySelector(
    ".modal-self-pickup__choose-delivery-tab-active span",
  );
  selectedPvz = { point, price: price ? price.textContent.trim() : "" };
}

export function getSelectedPvz() {
  return selectedPvz;
}
