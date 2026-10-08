export function basketPromoShowArrow() {
  const inputPromo = document.querySelector(".basket__buy-promo__input");
  const arrowSubmit = document.querySelector(".basket__buy-promo__arrow");

  if (!inputPromo || !arrowSubmit) return;

  let isHasTextInput = false;

  const showArrow = () => {
    isHasTextInput = true;
    arrowSubmit.style.opacity = 1;
  };

  const hiddenArrow = () => {
    isHasTextInput = false;
    arrowSubmit.style.opacity = 0;
  };

  const handleInputChange = () => {
    const hasTextInput = inputPromo.value.trim().length > 0;

    if (hasTextInput) {
      showArrow();
    } else {
      hiddenArrow();
    }
  };

  inputPromo.addEventListener("input", handleInputChange);

  handleInputChange();
}
