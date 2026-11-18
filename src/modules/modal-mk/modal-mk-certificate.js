import gsap from "gsap";

export function initModalMkCertificate() {
  const modal = document.querySelector(".modal-mk");
  if (!modal) return;

  const radios = modal.querySelectorAll('input[name="payment_method"]');
  const confirmBlock = modal.querySelector(".order-placement__way-confirm");

  if (!radios.length || !confirmBlock) return;

  const yesRadio = Array.from(radios).find(
    (radio) => radio.value === "yookassa_online",
  );
  const noRadio = Array.from(radios).find((radio) => radio.value === "invoice");

  if (!yesRadio || !noRadio) return;

  function updateConfirmBlock() {
    if (yesRadio.checked) {
      gsap.to(confirmBlock, {
        height: confirmBlock.scrollHeight,
        duration: 0.4,
        ease: "power2.inOut",
      });
    } else {
      gsap.to(confirmBlock, {
        height: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });
    }
  }

  // При инициализации выбрана кнопка "Нет"
  noRadio.checked = true;
  yesRadio.checked = false;
  confirmBlock.style.height = "0";

  radios.forEach((radio) => {
    radio.addEventListener("change", updateConfirmBlock);
  });
}
