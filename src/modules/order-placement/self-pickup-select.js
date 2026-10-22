export function fillSelfPickupSelect({ point, price }) {
  const block = document.querySelector(".order-placement__town-self-select");
  const def = document.querySelector(".order-placement__town-self-def");
  if (!block) return;

  if (def) def.style.display = "none";
  block.style.display = "block";

  block.querySelector(".order-placement__town-self-def-pvz img").src =
    point.name_delivery;
  block.querySelector(".order-placement__town-self-select-adress").value =
    point.address;
  block.querySelector(
    ".order-placement__town-self-select-delivery-time",
  ).value = point.delivery_time;
  block.querySelector(".order-placement__town-self-select-price").value = price;

  const pvzReceipt = document
    .querySelector(".order-placement__town-receipt-btn-pvz-choose")
    .closest(".order-placement__town-receipt");
  pvzReceipt.querySelector("[data-pickup-point-input]").value = JSON.stringify({
    ...point,
    price,
  });
}
