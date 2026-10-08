export function basketHoverBonus() {
  const buttons = document.querySelectorAll(".modal-bonus-open");

  buttons.forEach((btn) => {
    const modal = btn.querySelector(".modal-bonus");
    if (!modal) return;

    let hideTimer = null;
    const DELAY = 300;

    function show() {
      clearTimeout(hideTimer);
      modal.style.display = "flex";
    }

    function scheduleHide() {
      hideTimer = setTimeout(() => {
        modal.style.display = "none";
      }, DELAY);
    }

    btn.addEventListener("mouseenter", show);
    btn.addEventListener("mouseleave", scheduleHide);

    modal.addEventListener("mouseenter", show);
    modal.addEventListener("mouseleave", scheduleHide);
  });
}
