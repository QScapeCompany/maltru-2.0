export function tabsPayment() {
  const tabButtons = document.querySelectorAll(".payment__tab");
  const tabContent = document.querySelectorAll(".payment__content");
  let activeTab = 0;

  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove("payment__content-active");
    });

    tabButtons.forEach((button) => {
      button.classList.remove("payment__tab-active");
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add("payment__content-active");
    tabButtons[index].classList.add("payment__tab-active");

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
