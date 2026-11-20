export function openSearch() {
  const modal = document.querySelector(".header__search-modal");
  const btnOpenSearch = document.querySelectorAll(".header-nav__search-open");
  const mainBc = document.querySelector(".main");
  const navBc = document.querySelector(".nav");

  const inputSearch = document.querySelector(
    ".header-nav__search__form-text",
  );

  if (!modal || !btnOpenSearch.length) return;

  let isOpen = false;

  const openModal = () => {
    isOpen = true;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    mainBc.classList.add("main-fon-bc");
    navBc.classList.add("nav-fon-bc");
  };

  const closeModal = () => {
    isOpen = false;
    document.body.style.overflow = "";
    modal.style.display = "none";
    mainBc.classList.remove("main-fon-bc");
    navBc.classList.remove("nav-fon-bc");
  };

  const handleInputChange = () => {
    const hasTextInput = inputSearch.value.trim().length > 0;

    if (hasTextInput) {
      openModal();
    } else {
      closeModal();
    }
  };

  inputSearch.addEventListener("input", handleInputChange);

  handleInputChange();
}
