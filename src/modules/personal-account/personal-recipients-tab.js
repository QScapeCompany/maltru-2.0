export function personalRecipientsTab() {
  const tabButtons = document.querySelectorAll(
    ".personal-account__content-recipients-tab",
  );
  const tabContent = document.querySelectorAll(
    ".personal-account__content-recipients-content",
  );
  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove(
        "personal-account__content-recipients-content-active",
      );
    });

    tabButtons.forEach((button) => {
      button.classList.remove(
        "personal-account__content-recipients-tab-active",
      );
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add(
      "personal-account__content-recipients-content-active",
    );
    tabButtons[index].classList.add(
      "personal-account__content-recipients-tab-active",
    );
  }

  function init() {
    tabButtons.forEach((button, index) => {
      button.addEventListener("click", () => showTab(index));
    });

    showTab(0);
  }

  return { init, showTab };
}
