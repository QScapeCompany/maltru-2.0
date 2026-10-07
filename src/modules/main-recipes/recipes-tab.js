export function tabOpenRecipes() {
  const tabButtons = document.querySelectorAll(".main-recipes__tab");
  const tabContent = document.querySelectorAll(".main-recipes__content");
  let activeTab = 0;

  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove("main-recipes__content-active");
    });

    tabButtons.forEach((button) => {
      button.classList.remove("main-recipes__tab-active");
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add("main-recipes__content-active");
    tabButtons[index].classList.add("main-recipes__tab-active");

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
