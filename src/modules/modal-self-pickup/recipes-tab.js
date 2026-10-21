export function tabOpenSelfPickup() {
  const tabButtons = document.querySelectorAll(".modal-self-pickup__tab");
  const tabContent = document.querySelectorAll(".modal-self-pickup__content");
  let activeTab = 0;

  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove("modal-self-pickup__content-active");
    });

    tabButtons.forEach((button) => {
      button.classList.remove("modal-self-pickup__tab-active");
    });

    // Показываем выбранный
    tabContent[index].style.display = "flex";
    tabContent[index].classList.add("modal-self-pickup__content-active");
    tabButtons[index].classList.add("modal-self-pickup__tab-active");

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
