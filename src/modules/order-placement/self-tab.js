export function tabOpenSelf() {
  const tabButtons = document.querySelectorAll(".order-placement__town-self");
  const tabContent = document.querySelectorAll(
    ".order-placement__town-receipt",
  );
  let activeTab = 0;

  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove("order-placement__town-receipt-active");
    });

    tabButtons.forEach((button) => {
      button.classList.remove("order-placement__town-self-active");
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add("order-placement__town-receipt-active");
    tabButtons[index].classList.add("order-placement__town-self-active");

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
