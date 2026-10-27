const ORDER_SELECT = ".order-placement__town-self-select";
const ORDER_DEF = ".order-placement__town-self-def";
const PVZ_BLOCK = ".order-placement__town-self-select-block";
const PVZ_CHOOSE_BLOCK = ".order-placement__town-self-select-pickup__pvz";
const WAREHOUSE_BLOCK = ".order-placement__town-self-select-pickup__warehouse";
const BASKET_BLOCK = ".order-placement__town-self-select-pickup__basket";

const view = {
  warehouse: false,
  basket: false,
  pvz: false,
  pvzChoose: false,
};

const STATE_KEY = "selfPickupState";

let warehouseData = null;

function saveState() {
  window.localStorage.setItem(
    STATE_KEY,
    JSON.stringify({
      warehouse: view.warehouse ? warehouseData : null,
      basket: view.basket,
    }),
  );
}

function toggleBlock(root, selector, visible) {
  root.querySelector(selector).style.display = visible ? "" : "none";
}

function renderView() {
  const block = document.querySelector(ORDER_SELECT);
  const def = document.querySelector(ORDER_DEF);
  const anyVisible = Object.values(view).some(Boolean);

  block.style.display = anyVisible ? "block" : "";
  def.style.display = anyVisible ? "none" : "";
  toggleBlock(block, PVZ_BLOCK, view.pvz);
  toggleBlock(block, PVZ_CHOOSE_BLOCK, view.pvzChoose);
  toggleBlock(block, WAREHOUSE_BLOCK, view.warehouse);
  toggleBlock(block, BASKET_BLOCK, view.basket);
  saveState();
}

function getPvzPickupInput() {
  return document
    .querySelector(".order-placement__town-receipt-btn-pvz-choose")
    .closest(".order-placement__town-receipt")
    .querySelector("[data-pickup-point-input]");
}

function getWarehousePickupInput() {
  return document.querySelector(
    ".order-placement__town-receipt [data-pickup-point-input]",
  );
}

function setWarehouseFields(warehouse) {
  warehouseData = warehouse;
  const block = document.querySelector(WAREHOUSE_BLOCK);
  block.querySelector(
    ".order-placement__town-self-select-pickup__warehouse-title input",
  ).value = warehouse.name;
  block.querySelector(
    ".order-placement__town-self-select-pickup__warehouse-adress",
  ).value = warehouse.address;
  block.querySelector(
    ".order-placement__town-self-select-pickup__warehouse-work-time",
  ).value = warehouse.schedule;
  getWarehousePickupInput().value = JSON.stringify(warehouse);
}

function resetWarehouseFields() {
  warehouseData = null;
  const block = document.querySelector(WAREHOUSE_BLOCK);
  block.querySelector(
    ".order-placement__town-self-select-pickup__warehouse-title input",
  ).value = "";
  block.querySelector(
    ".order-placement__town-self-select-pickup__warehouse-adress",
  ).value = "";
  block.querySelector(
    ".order-placement__town-self-select-pickup__warehouse-work-time",
  ).value = "";
  getWarehousePickupInput().value = "";
}

function fillPvzFields(selector, point) {
  const block = document.querySelector(selector);
  block.querySelector(".order-placement__town-self-select-def-pvz img").src =
    point.name_delivery;
  block.querySelector(".order-placement__town-self-select-adress").value =
    point.address;
  block.querySelector(
    ".order-placement__town-self-select-delivery-time",
  ).value = point.delivery_time;
  block.querySelector(".order-placement__town-self-select-price").value =
    point.price;

  const deliveryLabel = block.querySelector(
    ".order-placement__town-self-select-delivery-label",
  );
  if (deliveryLabel) {
    deliveryLabel.textContent = `${point.delivery_time} после отправки со склада`;
  }

  getPvzPickupInput().value = JSON.stringify({ ...point });
}

function resetPvzFields(selector) {
  const block = document.querySelector(selector);
  block
    .querySelector(".order-placement__town-self-select-def-pvz img")
    .removeAttribute("src");
  block.querySelector(".order-placement__town-self-select-adress").value = "";
  block.querySelector(
    ".order-placement__town-self-select-delivery-time",
  ).value = "";
  block.querySelector(".order-placement__town-self-select-price").value = "";

  const deliveryLabel = block.querySelector(
    ".order-placement__town-self-select-delivery-label",
  );
  if (deliveryLabel) {
    deliveryLabel.textContent = "после отправки со склада";
  }

  getPvzPickupInput().value = "";
}

export function loadSelfPickupState() {
  const raw = window.localStorage.getItem(STATE_KEY);
  return raw ? JSON.parse(raw) : { warehouse: null, basket: false };
}

export function getSelectedWarehouse() {
  const raw = getWarehousePickupInput().value;
  return raw ? JSON.parse(raw) : null;
}

export function readWarehouse(item) {
  return {
    name: item
      .querySelector(".modal-self-pickup__item-title p")
      .textContent.trim(),
    address: item
      .querySelector(".modal-self-pickup__item-desc p")
      .textContent.replace(/\s+/g, " ")
      .trim(),
    products: item
      .querySelector(".modal-self-pickup__item-products-full")
      .textContent.trim(),
    schedule:
      item
        .querySelector(".modal-self-pickup__item-schedule")
        ?.textContent.trim() || "",
  };
}

export function selectWarehouse(warehouse, { basket = false } = {}) {
  resetPvzFields(PVZ_BLOCK);
  resetPvzFields(PVZ_CHOOSE_BLOCK);
  setWarehouseFields(warehouse);
  Object.assign(view, {
    warehouse: true,
    basket,
    pvz: false,
    pvzChoose: false,
  });
  renderView();
}

export function fillSelfPickupSelect({ point }) {
  resetPvzFields(PVZ_CHOOSE_BLOCK);
  fillPvzFields(PVZ_BLOCK, point);
  Object.assign(view, {
    warehouse: false,
    basket: false,
    pvz: true,
    pvzChoose: false,
  });
  renderView();
}

export function fillChoosePvz({ point }, warehouse = null) {
  resetPvzFields(PVZ_BLOCK);
  fillPvzFields(PVZ_CHOOSE_BLOCK, point);
  if (warehouse) setWarehouseFields(warehouse);
  Object.assign(view, {
    warehouse: Boolean(warehouse),
    basket: false,
    pvz: false,
    pvzChoose: true,
  });
  renderView();
}

export function clearSelfPickupSelect() {
  resetPvzFields(PVZ_BLOCK);
  resetPvzFields(PVZ_CHOOSE_BLOCK);
  resetWarehouseFields();
  Object.assign(view, {
    warehouse: false,
    basket: false,
    pvz: false,
    pvzChoose: false,
  });
  renderView();
}
