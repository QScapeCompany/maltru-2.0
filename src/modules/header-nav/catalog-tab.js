export function tabOpenCatalog() {
  const tabButtons = document.querySelectorAll(
    ".header-nav__modal-catalog-tab",
  );
  const tabContent = document.querySelectorAll(
    ".header-nav__modal-catalog-content",
  );
  let activeTab = 0;

  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove("header-nav__modal-catalog-content-active");
    });

    tabButtons.forEach((button) => {
      button.classList.remove("header-nav__modal-catalog-tab-active");
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add("header-nav__modal-catalog-content-active");
    tabButtons[index].classList.add("header-nav__modal-catalog-tab-active");

    activeTab = index;
  }

  function init() {
    tabButtons.forEach((button, index) => {
      button.addEventListener("click", () => showTab(index));
    });

    showTab(0);
  }

  return { init, showTab };
}
