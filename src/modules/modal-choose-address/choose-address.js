const SEARCH_MIN_ITEMS = 6;

const createAddressItem = (address) => `
  <div class="modal-choose-address__item" data-address-id="${address.id}">
    <input type="checkbox" class="modal-choose-address__item-input" hidden>

    <p class="modal-choose-address__item-title">
      ${address.address}
    </p>

    <div class="modal-choose-address__item-info">
      <p>
        ${address.postalCode}
      </p>
    </div>
  </div>`;

function toggleSearchVisibility(searchForm, itemsCount) {
  searchForm.style.display = itemsCount > SEARCH_MIN_ITEMS ? "" : "none";
}

function bindAddressSearch(searchForm, items) {
  searchForm.addEventListener("submit", (e) => e.preventDefault());

  searchForm.querySelector("input").addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();

    items.forEach((item) => {
      const title = item
        .querySelector(".modal-choose-address__item-title")
        .textContent.trim()
        .toLowerCase();

      item.style.display = title.includes(query) ? "" : "none";
    });
  });
}

export function chooseAddress({ addresses, onConfirm = () => {} }) {
  const modal = document.querySelector(".modal-choose-address");
  const itemsContainer = modal.querySelector(".modal-choose-address__items");
  const button = modal.querySelector(".modal-choose-address__footer button");
  const searchForm = modal.querySelector(".modal-choose-address__body-form");

  itemsContainer.innerHTML = addresses.map(createAddressItem).join("");

  const items = itemsContainer.querySelectorAll(".modal-choose-address__item");

  const getCheckbox = (item) =>
    item.querySelector(".modal-choose-address__item-input");

  const getSelectedItem = () =>
    Array.from(items).find((item) => getCheckbox(item).checked);

  toggleSearchVisibility(searchForm, items.length);
  bindAddressSearch(searchForm, items);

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
      item.classList.remove("modal-choose-address__item-active");
    });
    selectedItem.classList.add("modal-choose-address__item-active");

    onConfirm(
      addresses.find(
        (address) => address.id === selectedItem.dataset.addressId,
      ),
    );
  });
}
