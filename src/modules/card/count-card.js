export function basketCountCard() {
  let initialCount = 1;
  const container = document.querySelectorAll(".card__footer-in-all");

  container.forEach((el) => {
    const minusBtn = el.querySelector(".count-minus");
    const plusBtn = el.querySelector(".count-plus");
    const resultValue = el.querySelector(".count-result");

    function minus() {
      if (initialCount > 0) {
        initialCount--;
      } else if (initialCount === 0) {
        minusBtn.style.opacity = 0.3;
      }
    }

    function plus() {
      if (initialCount >= 0) {
        initialCount++;
      } else if (initialCount === 10000) {
        plusBtn.style.opacity = 0.3;
      }
    }

    minusBtn.addEventListener("click", () => {
      minus();
      resultValue.textContent = initialCount;
    });

    plusBtn.addEventListener("click", () => {
      plus();
      resultValue.textContent = initialCount;
    });
  });
}
