import gsap from "gsap";

export function initModalMkCost() {
  const modal = document.querySelector(".modal-mk");
  if (!modal) return;

  const radios = modal.querySelectorAll('input[name="mk-cost"]');
  const townThereBlock = modal.querySelector(
    ".modal-mk__form-contact-data-item-town-there",
  );

  if (!radios.length || !townThereBlock) return;

  function updateTownThereBlock() {
    const offlineRadio = Array.from(radios).find(
      (radio) => radio.value === "offline",
    );

    if (offlineRadio?.checked) {
      gsap.to(townThereBlock, {
        height: townThereBlock.scrollHeight,
        duration: 0.4,
        ease: "power2.inOut",
      });
    } else {
      gsap.to(townThereBlock, {
        height: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });
    }
  }

  radios.forEach((radio) => {
    radio.addEventListener("change", updateTownThereBlock);
  });

  // Инициализация состояния при загрузке
  updateTownThereBlock();
}
