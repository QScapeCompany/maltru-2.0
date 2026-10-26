const SEARCH_MIN_ITEMS = 6;

const createCarItem = (car) => `
  <div class="modal-choose-car__item" data-car-id="${car.id}">
    <input type="checkbox" class="modal-choose-car__item-input" hidden>

    <p class="modal-choose-car__item-title">
      ${car.nameBrand}
    </p>

    <div class="modal-choose-car__item-info">
      <p>
        ${car.stateNumber}
      </p>
    </div>
  </div>`;

function toggleSearchVisibility(searchForm, itemsCount) {
  searchForm.style.display = itemsCount > SEARCH_MIN_ITEMS ? "" : "none";
}

function bindCarSearch(searchForm, items) {
  searchForm.addEventListener("submit", (e) => e.preventDefault());

  searchForm.querySelector("input").addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();

    items.forEach((item) => {
      const title = item
        .querySelector(".modal-choose-car__item-title")
        .textContent.trim()
        .toLowerCase();

      item.style.display = title.includes(query) ? "" : "none";
    });
  });
}

export function chooseCar({ cars, onConfirm = () => {} }) {
  const modal = document.querySelector(".modal-choose-car");
  const itemsContainer = modal.querySelector(".modal-choose-car__items");
  const button = modal.querySelector(".modal-choose-car__footer button");
  const searchForm = modal.querySelector(".modal-choose-car__body-form");

  itemsContainer.innerHTML = cars.map(createCarItem).join("");

  const items = itemsContainer.querySelectorAll(".modal-choose-car__item");

  const getCheckbox = (item) =>
    item.querySelector(".modal-choose-car__item-input");

  const getSelectedItem = () =>
    Array.from(items).find((item) => getCheckbox(item).checked);

  toggleSearchVisibility(searchForm, items.length);
  bindCarSearch(searchForm, items);

  items.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();

      items.forEach((other) => {
        getCheckbox(other).checked = false;
      });

      getCheckbox(item).checked = true;
      button.classList.replace("btn-green-disabled", "btn-green");
    });
  });

  button.addEventListener("click", (e) => {
    e.preventDefault();

    const selectedItem = getSelectedItem();
    if (!selectedItem) return;

    items.forEach((item) => {
      item.classList.remove("modal-choose-car__item-active");
    });
    selectedItem.classList.add("modal-choose-car__item-active");

    onConfirm(cars.find((car) => car.id === selectedItem.dataset.carId));
  });
}
