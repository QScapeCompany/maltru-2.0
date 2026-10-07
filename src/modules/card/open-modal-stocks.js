export function openModalStocks() {
  const triggers = document.querySelectorAll(".modal-stocks-open");
  if (!triggers.length) return;

  const DELAY = 200;
  const OFFSET_TOP = 40;
  const OFFSET_LEFT = -12;
  const EDGE_GAP = 8;
  const closeTimers = new Map();
  const activeModals = new Map();
  const pairs = [];

  function placeModal(trigger, modal) {
    const rect = trigger.getBoundingClientRect();
    const maxLeft = window.innerWidth - modal.offsetWidth - EDGE_GAP;
    const left = Math.min(
      Math.max(EDGE_GAP, rect.left + OFFSET_LEFT),
      Math.max(EDGE_GAP, maxLeft),
    );

    modal.style.top = `${rect.top + OFFSET_TOP}px`;
    modal.style.left = `${left}px`;
  }

  function openModal(trigger, modal) {
    clearTimeout(closeTimers.get(modal));

    if (modal.parentNode !== document.body) {
      document.body.appendChild(modal);
    }

    modal.classList.add("modal-buy--active");
    modal.style.display = "flex";
    placeModal(trigger, modal);
    activeModals.set(modal, trigger);
  }

  function closeModal(modal) {
    const timer = setTimeout(() => {
      modal.classList.remove("modal-buy--active");
      modal.style.display = "none";
      activeModals.delete(modal);
    }, DELAY);
    closeTimers.set(modal, timer);
  }

  triggers.forEach((trigger) => {
    const modal = trigger.querySelector(".modal-stock");
    if (!modal) return;

    pairs.push({ trigger, modal });

    trigger.addEventListener("mouseenter", () => openModal(trigger, modal));
    trigger.addEventListener("mouseleave", () => closeModal(modal));

    modal.addEventListener("mouseenter", () => openModal(trigger, modal));
    modal.addEventListener("mouseleave", () => closeModal(modal));
  });

  // Закрытие при клике вне триггера и вне его модалки
  document.addEventListener("click", (e) => {
    pairs.forEach(({ trigger, modal }) => {
      const isInsideTrigger = trigger.contains(e.target);
      const isInsideModal = modal.contains(e.target);

      if (!isInsideTrigger && !isInsideModal) {
        closeModal(modal);
      }
    });
  });

  const reposition = () => {
    activeModals.forEach((trigger, modal) => placeModal(trigger, modal));
  };

  window.addEventListener("scroll", reposition, true);
  window.addEventListener("resize", reposition);
}
