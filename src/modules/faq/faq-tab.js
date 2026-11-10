export function faqTab() {
  const tabButtons = document.querySelectorAll(".faq__block-tab");
  const tabContent = document.querySelectorAll(".faq__block-content");
  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove("faq__block-content-active");
    });

    tabButtons.forEach((button) => {
      button.classList.remove("faq__block-tab-active");
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add("faq__block-content-active");
    tabButtons[index].classList.add("faq__block-tab-active");
  }

  function init() {
    tabButtons.forEach((button, index) => {
      button.addEventListener("click", () => showTab(index));
    });

    showTab(0);
  }

  return { init, showTab };
}
