const SELECT_BLOCK = ".order-placement__town-transport-company-select-current";
const CHOOSE_BUTTON = ".btn-border.modal-preferred-warehouse-open";
const CLEAN_BUTTON = ".order-placement__town-transport-company-clean";

const getElements = () => ({
  selectBlock: document.querySelector(SELECT_BLOCK),
  chooseButton: document.querySelector(CHOOSE_BUTTON),
  cleanButton: document.querySelector(CLEAN_BUTTON),
});

export function renderPreferredWarehouseDisplay(warehouse) {
  const { selectBlock, chooseButton, cleanButton } = getElements();

  if (!selectBlock || !chooseButton || !cleanButton) return;

  if (!warehouse) {
    selectBlock.style.display = "none";
    chooseButton.style.display = "";
    cleanButton.style.display = "none";
    return;
  }

  const titleInput = selectBlock.querySelector(
    ".order-placement__town-transport-company__warehouse-title input",
  );
  const addressInput = selectBlock.querySelector(
    ".order-placement__town-transport-company__warehouse-adress",
  );
  const scheduleInput = selectBlock.querySelector(
    ".order-placement__town-transport-company__warehouse-work-time",
  );

  if (titleInput) titleInput.value = warehouse.name;
  if (addressInput) addressInput.value = warehouse.address;
  if (scheduleInput) scheduleInput.value = warehouse.schedule;

  selectBlock.style.display = "";
  chooseButton.style.display = "none";
  cleanButton.style.display = "";
}

export function bindPreferredWarehouseClean(onClean) {
  const { cleanButton } = getElements();
  cleanButton?.addEventListener("click", (e) => {
    e.preventDefault();
    onClean();
  });
}
