const SEARCH_MIN_ITEMS = 6;

const createRecipientItem = (recipient) => `
  <div class="modal-choose-recipient__item ${recipient.entity}-entity" data-recipient-id="${recipient.id}">
    <input type="checkbox" class="modal-choose-recipient__item-input" hidden>

    <p class="modal-choose-recipient__item-title">
      ${recipient.name}
    </p>

    <div class="modal-choose-recipient__item-info">
      <a href="#">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.4996 10.233V12.19C13.5003 12.3717 13.463 12.5515 13.3901 12.718C13.3172 12.8845 13.2102 13.0339 13.0761 13.1567C12.942 13.2795 12.7836 13.373 12.6111 13.4312C12.4387 13.4894 12.256 13.5111 12.0747 13.4947C10.0633 13.2766 8.13128 12.5907 6.43379 11.492C4.85449 10.4905 3.51552 9.15414 2.51197 7.57797C1.40731 5.87614 0.719857 3.93855 0.505305 1.92217C0.488971 1.74177 0.510453 1.55996 0.568382 1.38831C0.62631 1.21665 0.719418 1.05892 0.841775 0.925143C0.964133 0.791368 1.11306 0.684486 1.27907 0.611302C1.44509 0.538117 1.62455 0.500234 1.80604 0.500063H3.76695C4.08416 0.496947 4.39169 0.609056 4.63221 0.815492C4.87273 1.02193 5.02983 1.30861 5.07422 1.62209C5.15699 2.24838 5.31048 2.86332 5.53177 3.45517C5.61971 3.68866 5.63874 3.94241 5.58661 4.18637C5.53448 4.43032 5.41337 4.65425 5.23763 4.83161L4.40751 5.66008C5.338 7.29325 6.69292 8.64549 8.32933 9.57413L9.15945 8.74566C9.33717 8.57027 9.56154 8.4494 9.80598 8.39737C10.0504 8.34534 10.3047 8.36434 10.5386 8.45211C11.1317 8.67296 11.7478 8.82614 12.3753 8.90874C12.6929 8.95345 12.9828 9.11306 13.1901 9.35723C13.3974 9.60139 13.5076 9.91307 13.4996 10.233Z" stroke-linecap="round" stroke-linejoin="round" stroke="#9D9D9D"/>
              </svg>
        ${recipient.phone}
      </a>

      <a href="#">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.3 3H13.7C14.415 3 15 3.61875 15 4.375V12.625C15 13.3813 14.415 14 13.7 14H3.3C2.585 14 2 13.3813 2 12.625V4.375C2 3.61875 2.585 3 3.3 3Z" stroke-linecap="round" stroke-linejoin="round" stroke="#9D9D9D"/>
                <path d="M15 4L8.5 9L2 4" stroke-linecap="round" stroke-linejoin="round" stroke="#9D9D9D"/>
              </svg>
        ${recipient.email}
      </a>
    </div>
  </div>`;

function toggleSearchVisibility(searchForm, itemsCount) {
  searchForm.style.display = itemsCount > SEARCH_MIN_ITEMS ? "" : "none";
}

function bindRecipientSearch(searchForm, items) {
  searchForm.addEventListener("submit", (e) => e.preventDefault());

  searchForm.querySelector("input").addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();

    items.forEach((item) => {
      const title = item
        .querySelector(".modal-choose-recipient__item-title")
        .textContent.trim()
        .toLowerCase();

      item.style.display = title.includes(query) ? "" : "none";
    });
  });
}

export function chooseRecipient({ recipients, onConfirm = () => {} }) {
  const modal = document.querySelector(".modal-choose-recipient");
  const itemsContainer = modal.querySelector(".modal-choose-recipient__items");
  const button = modal.querySelector(".modal-choose-recipient__footer button");
  const searchForm = modal.querySelector(".modal-choose-recipient__body-form");

  itemsContainer.innerHTML = recipients.map(createRecipientItem).join("");

  const items = itemsContainer.querySelectorAll(
    ".modal-choose-recipient__item",
  );

  const getCheckbox = (item) =>
    item.querySelector(".modal-choose-recipient__item-input");

  const getSelectedItem = () =>
    Array.from(items).find((item) => getCheckbox(item).checked);

  toggleSearchVisibility(searchForm, items.length);
  bindRecipientSearch(searchForm, items);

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
      item.classList.remove("modal-choose-recipient__item-active");
    });
    selectedItem.classList.add("modal-choose-recipient__item-active");

    onConfirm(
      recipients.find(
        (recipient) => recipient.id === selectedItem.dataset.recipientId,
      ),
    );
  });
}
