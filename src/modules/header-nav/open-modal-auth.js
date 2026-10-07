export function openModalAuth() {
  const loginTrigger = document.querySelector(".header__modal-auth-open");
  const modal = document.querySelector(".header-nav__modal-auth");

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
