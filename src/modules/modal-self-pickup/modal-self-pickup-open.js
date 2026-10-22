export function modalSelfPickupOpen({ showTab }) {
  const modal = document.querySelector(".modal-self-pickup");
  const btnsOpen = document.querySelectorAll(".modal-self-pickup-open");
  const btnClose = modal.querySelector(".modal-self-pickup__close");

  const closeModal = () => {
    modal.style.display = "none";
    document.body.style.overflow = "";
    document.removeEventListener("keydown", handleEscape);
  };

  const handleEscape = (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  };

  btnsOpen.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      showTab(Number(btn.dataset.tab));
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleEscape);
    });
  });

  btnClose?.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  return { close: closeModal };
}
