export function personalAccountTab() {
  const tabButtons = document.querySelectorAll(".personal-account__tab--js");
  const tabContent = document.querySelectorAll(".personal-account__content");
  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove("personal-account__content-active");
    });

    tabButtons.forEach((button) => {
      button.classList.remove("personal-account__tab--js-active");
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add("personal-account__content-active");
    tabButtons[index].classList.add("personal-account__tab--js-active");
  }

  function init() {
    tabButtons.forEach((button, index) => {
      button.addEventListener("click", () => showTab(index));
    });

    showTab(0);
  }

  return { init, showTab };
}
