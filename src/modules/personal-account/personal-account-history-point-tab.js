export function personalAccountHistoryPointTab({ onTabChange } = {}) {
  const tabButtons = document.querySelectorAll(
    ".personal-account__content-points-history-tab",
  );
  const tabContent = document.querySelectorAll(
    ".personal-account__content-points-history-items",
  );
  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove(
        "personal-account__content-points-history-items-active",
      );
    });

    tabButtons.forEach((button) => {
      button.classList.remove(
        "personal-account__content-points-history-tab-active",
      );
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add(
      "personal-account__content-points-history-items-active",
    );
    tabButtons[index].classList.add(
      "personal-account__content-points-history-tab-active",
    );

    if (onTabChange) {
      onTabChange(index);
    }
  }

  function init() {
    tabButtons.forEach((button, index) => {
      button.addEventListener("click", () => showTab(index));
    });

    showTab(0);
  }

  return { init, showTab };
}
