const STORAGE_KEY = "otherRecipient";

const getCurrentBlock = () =>
  document.querySelector(".order-placement__recipient-other-current");

const getBodyBlock = () =>
  document.querySelector(".order-placement__recipient-other-people-body");

const getCheckbox = () =>
  document.querySelector(
    ".order-placement__recipient-other-people .modification-option input",
  );

function renderOtherRecipient(recipient) {
  const current = getCurrentBlock();
  const body = getBodyBlock();

  if (!recipient) {
    current.style.display = "none";
    body.style.display = "";
    return;
  }

  current.querySelector("[data-other-recipient-name]").textContent =
    recipient.name;
  if (recipient.representative) {
    current.querySelector("[data-other-recipient-representative]").textContent =
      recipient.representative;
  } else {
    current.querySelector(
      "[data-other-recipient-representative]",
    ).style.display = "none";
  }
  current.querySelector("[data-other-recipient-phone]").textContent =
    recipient.phone;
  current.querySelector("[data-other-recipient-email]").textContent =
    recipient.email;

  current.querySelector('input[name="other_recipient_id"]').value =
    recipient.id;
  current.querySelector('input[name="other_recipient_name"]').value =
    recipient.name;
  if (recipient.representative) {
    current.querySelector(
      'input[name="other_recipient_representative"]',
    ).value = recipient.representative;
  }
  current.querySelector('input[name="other_recipient_phone"]').value =
    recipient.phone;
  current.querySelector('input[name="other_recipient_email"]').value =
    recipient.email;

  current.style.display = "";
  body.style.display = "none";
  getCheckbox().checked = true;
}

function loadOtherRecipient() {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function initOtherRecipient() {
  renderOtherRecipient(loadOtherRecipient());
}

export function setOtherRecipient(recipient) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recipient));
  renderOtherRecipient(recipient);
}

export function clearOtherRecipient() {
  window.localStorage.removeItem(STORAGE_KEY);
  renderOtherRecipient(null);
}
