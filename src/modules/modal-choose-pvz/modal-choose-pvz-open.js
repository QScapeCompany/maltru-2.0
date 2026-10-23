export function modalChoosePvzOpen({ onOpen = () => {} } = {}) {
  const modal = document.querySelector(".modal-choose-pvz");
  const btnClose = modal.querySelector(".modal-choose-pvz__close");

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

  const open = () => {
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);
    onOpen();
  };

  btnClose?.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  return { open, close: closeModal };
}
