export function openCatalog() {
  const modal = document.querySelector(".header-nav__modal-catalog");
  const modalSvgOpen = document.querySelector(".header__catag-svg-close");
  const modalSvgClose = document.querySelector(".header__catag-svg-open");
  const btnOpenSearch = document.querySelectorAll(".header__catalog-open");
  const mainBc = document.querySelector(".main");
  const navBc = document.querySelector(".nav");
  const btnCloseSearch = document.querySelectorAll(
    ".search-modal__header-close",
  );

  if (!modal || !btnOpenSearch.length) return;

  // Текущее состояние модалки (без чтения стилей каждый раз)
  let isOpen = false;

  const openModal = () => {
    isOpen = true;
    modal.style.display = "flex";
    if (modalSvgOpen) modalSvgOpen.style.display = "none";
    if (modalSvgClose) modalSvgClose.style.display = "flex";
    mainBc.classList.add("main-fon-bc");
    navBc.classList.add("nav-fon-bc");
    document.addEventListener("keydown", handleEscape);
  };

  const closeModal = () => {
    isOpen = false;
    modal.style.display = "none";
    if (modalSvgOpen) modalSvgOpen.style.display = "flex";
    if (modalSvgClose) modalSvgClose.style.display = "none";
    mainBc.classList.remove("main-fon-bc");
    navBc.classList.remove("nav-fon-bc");
    document.removeEventListener("keydown", handleEscape);
  };

  const toggleModal = () => {
    isOpen ? closeModal() : openModal();
  };

  const handleEscape = (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  };

  // Открытие/закрытие одной и той же кнопкой
  btnOpenSearch.forEach((btn) => {
    btn?.addEventListener("click", (e) => {
      e.preventDefault();
      toggleModal();
    });
  });

  // Крестик внутри модалки
  btnCloseSearch.forEach((btnClose) => {
    btnClose?.addEventListener("click", closeModal);
  });

  // Клик по фону
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}
