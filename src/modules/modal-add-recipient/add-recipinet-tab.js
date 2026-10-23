export function tabAddRecipient() {
  const tabButtons = document.querySelectorAll(".modal-add-recipient__tab");
  const tabContent = document.querySelectorAll(".modal-add-recipient__body");
  let activeTab = 0;

  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove("modal-add-recipient__body-active");
    });

    tabButtons.forEach((button) => {
      button.classList.remove("modal-add-recipient__tab-active");
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add("modal-add-recipient__body-active");
    tabButtons[index].classList.add("modal-add-recipient__tab-active");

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
