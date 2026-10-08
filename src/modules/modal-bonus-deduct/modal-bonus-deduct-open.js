export function modalBonusDeductOpen() {
  const modal = document.querySelector(".modal-bonus-deduct");
  const btnOpenSearch = document.querySelectorAll(".bonus-deduct-open");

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

  btnOpenSearch.forEach((btn) => {
    const btnCloseSearch = document.querySelectorAll(".bonus-deduct-close");

    btn?.addEventListener("click", (e) => {
      e.preventDefault();
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleEscape);
    });

    btnCloseSearch.forEach((btnClose) => {
      btnClose?.addEventListener("click", closeModal);
    });

    modal?.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  });
}
