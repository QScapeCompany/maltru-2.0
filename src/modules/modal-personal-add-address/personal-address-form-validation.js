export function personalAddressFormValidation() {
  const orderTown = document.getElementById("personal-address-town");
  const orderStreet = document.getElementById("personal-address-street");
  const orderHouse = document.getElementById("personal-address-house");
  const orderApartment = document.getElementById("personal-address-apartment");
  const buttonForm = document.querySelector(
    ".modal-personal-add-address__footer-save",
  );

  if (
    !orderTown ||
    !orderStreet ||
    !orderHouse ||
    !orderApartment ||
    !buttonForm
  )
    return;

  const updateButton = () => {
    const isValid =
      orderApartment.value.trim().length > 0 &&
      orderHouse.value.trim().length > 0 &&
      orderStreet.value.trim().length > 0 &&
      orderTown.value.trim().length > 0;

    buttonForm.classList.toggle("btn-green", isValid);
    buttonForm.classList.toggle("btn-green-disabled", !isValid);
    buttonForm.disabled = !isValid;
  };

  [orderTown, orderStreet, orderHouse, orderApartment].forEach((el) =>
    el.addEventListener("input", updateButton),
  );

  updateButton();
}
