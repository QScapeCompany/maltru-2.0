export function basketPromoDelete() {
  const container = document.querySelector(".basket__buy-promo-container");
  if (!container) return;

  const blocks = container.querySelectorAll(".basket__buy-promo");
  if (blocks.length < 2) return;

  const [inputBlock, appliedBlock] = blocks;
  const deleteBtn = appliedBlock.querySelector(".basket__buy-promo__delete");
  if (!deleteBtn) return;

  deleteBtn.addEventListener("click", () => {
    inputBlock.classList.remove("basket__buy-promo--hidden");
    appliedBlock.classList.add("basket__buy-promo--hidden");

    const input = inputBlock.querySelector(".basket__buy-promo__input");
    if (input) input.value = "";
  });
}
