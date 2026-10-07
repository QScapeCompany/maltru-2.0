export function openModalUnAuth() {
  const loginTrigger = document.querySelector(".header__modal-unauth-open");
  const modal = document.querySelector(".header-nav__link-modal");

  if (!loginTrigger || !modal) return;

  let closeTimer = null;
  const DELAY = 200;

  function openModal() {
    clearTimeout(closeTimer);
    modal.classList.add("modal-buy--active");
    modal.style.display = "flex";
  }

  function closeModal() {
    closeTimer = setTimeout(() => {
      modal.classList.remove("modal-buy--active");
      modal.style.display = "none";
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
