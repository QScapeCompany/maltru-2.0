export function openModalSelectInfo() {
  const triggers = document.querySelectorAll(
    ".order-placement__town-self-select-input-info-svg-open",
  );
  if (!triggers.length) return;

  const DELAY = 200;
  const timers = new WeakMap();

  triggers.forEach((trigger) => {
    const modal = trigger
      .closest(".order-placement__town-self-select-input-info")
      ?.querySelector(".order-placement__town-self-select-input-info-block");
    if (!modal) return;

    const open = () => {
      clearTimeout(timers.get(modal));
      modal.style.display = "flex";
    };

    const close = () => {
      const timer = setTimeout(() => {
        modal.style.display = "none";
      }, DELAY);
      timers.set(modal, timer);
    };

    trigger.addEventListener("mouseenter", open);
    trigger.addEventListener("mouseleave", close);

    modal.addEventListener("mouseenter", open);
    modal.addEventListener("mouseleave", close);
  });
}
