const STORAGE_KEY = "selectedPreferredWarehouse";

let selectedWarehouseId = null;

const createProductItems = () =>
  Array(7)
    .fill(0)
    .map(
      () => `
    <a href="#" class="modal-preferred-warehouse__available-item">
      <img src="../assets/images/modal-self-pickup/photo.png" alt="">
    </a>`,
    )
    .join("");

const createWarehouseItem = (warehouse) => `
  <div class="modal-preferred-warehouse__item" data-warehouse-id="${warehouse.id}">
    <div class="modal-preferred-warehouse__item-title">
      <p>${warehouse.name}</p>

      <button class="modal-preferred-warehouse__item-title-open">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 7.5L10 12.5L15 7.5" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" stroke="#1A212B"/>
        </svg>
      </button>
    </div>

    <div class="modal-preferred-warehouse__item-desc">
      <p>${warehouse.address}</p>

      <div class="modal-preferred-warehouse__item-products-full">
        ${warehouse.products}
      </div>
    </div>

    <div class="modal-preferred-warehouse__item-body">
      <div class="modal-preferred-warehouse__available">
        <p class="modal-preferred-warehouse__available-title">
          Заберите бесплатно уже сегодня:
        </p>

        <div class="modal-preferred-warehouse__available-items">
          ${createProductItems()}
        </div>
      </div>

      <p class="modal-preferred-warehouse__item-schedule" hidden>${warehouse.schedule}</p>
      <button class="modal-preferred-warehouse__choose btn-border">
        Выбрать
      </button>
    </div>
  </div>`;

export function renderPreferredWarehouseItems(warehouses) {
  const container = document.querySelector(".modal-preferred-warehouse__items");
  if (!container) return;
  container.innerHTML = warehouses.map(createWarehouseItem).join("");
}

export function getSelectedPreferredWarehouse() {
  return selectedWarehouseId;
}

export function setSelectedPreferredWarehouse(id) {
  selectedWarehouseId = id;
  updateActiveItem();
}

export function updateActiveItem() {
  document
    .querySelectorAll(".modal-preferred-warehouse__item")
    .forEach((item) => {
      item.classList.toggle(
        "active",
        item.dataset.warehouseId === selectedWarehouseId,
      );
    });
}

export function initPreferredWarehouseSelection(warehouses, onSelect) {
  const modal = document.querySelector(".modal-preferred-warehouse");
  if (!modal) return;

  modal
    .querySelectorAll(".modal-preferred-warehouse__choose")
    .forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault();

        const item = button.closest(".modal-preferred-warehouse__item");
        const id = item?.dataset.warehouseId;
        const warehouse = warehouses.find((w) => w.id === id);
        if (!warehouse) return;

        setSelectedPreferredWarehouse(id);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(warehouse));
        onSelect(warehouse);
      });
    });
}

export function clearSelectedPreferredWarehouse() {
  selectedWarehouseId = null;
  window.localStorage.removeItem(STORAGE_KEY);
  updateActiveItem();
}

export function loadSelectedPreferredWarehouse() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
