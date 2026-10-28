export function addressFormValidation() {
  const orderTown = document.getElementById("order-town");
  const orderStreet = document.getElementById("order-street");
  const orderHouse = document.getElementById("order-house");
  const orderApartment = document.getElementById("order-apartment");
  const buttonForm = document.querySelector(".modal-add-address__footer-save");

  if (!orderTown || !orderStreet || !buttonForm) return;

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

  orderTown.addEventListener("input", updateButton);
  orderStreet.addEventListener("input", updateButton);

  updateButton();
}
