export function openModalPolz() {
  const loginTrigger = document.querySelector(".header__modal-polz-open");
  const modal = document.querySelector(".header__modal-polz");
  const svgArrow = document.querySelector(".header__modal-polz-svg");

  if (!loginTrigger || !modal) return;

  let closeTimer = null;
  const DELAY = 200;

  function openModal() {
    clearTimeout(closeTimer);
    modal.classList.add("modal-polz--active");
    modal.style.display = "flex";
    svgArrow.style.transform = "rotate(-180deg)";
  }

  function closeModal() {
    closeTimer = setTimeout(() => {
      modal.classList.remove("modal-polz--active");
      modal.style.display = "none";
      svgArrow.style.transform = "rotate(0)";
    }, DELAY);
  }

  loginTrigger.addEventListener("mouseenter", openModal);
  loginTrigger.addEventListener("mouseleave", closeModal);

  modal.addEventListener("mouseenter", openModal);
  modal.addEventListener("mouseleave", closeModal);

  document.addEventListener("click", function (e) {
    if (!loginTrigger.contains(e.target) && !modal.contains(e.target)) {
      closeModal();
    }
  });
}
