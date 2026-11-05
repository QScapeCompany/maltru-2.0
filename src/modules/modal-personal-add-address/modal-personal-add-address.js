export function modalPersonalAddAddress() {
  const modal = document.querySelector(".modal-personal-add-address");
  const btnOpenSearch = document.querySelectorAll(".modal-personal-add-address-open");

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
    const btnCloseSearch = document.querySelectorAll(
      ".modal-personal-add-address-close",
    );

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
