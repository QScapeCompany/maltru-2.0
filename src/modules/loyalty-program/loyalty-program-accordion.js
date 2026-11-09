import gsap from "gsap";

export function loyaltyProgramAccordion() {
  const blockDeliveryItems = document.querySelectorAll(
    ".loyalty-program__questions-item",
  );

  if (blockDeliveryItems.length === 0) {
    return;
  }

  blockDeliveryItems.forEach((blockDeliveryItem) => {
    const btnToggle = blockDeliveryItem.querySelector(
      ".loyalty-program__questions-item-show-more",
    );
    const blockAnimator = blockDeliveryItem.querySelector(
      ".loyalty-program__questions-item-body",
    );

    let isOpen = false;

    const showBlock = () => {
      gsap.to(blockAnimator, {
        height: "auto",
        duration: 0.4,
        ease: "power2.inOut",
      });

      isOpen = true;
    };

    const hiddenBlock = () => {
      gsap.to(blockAnimator, {
        height: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });

      isOpen = false;
    };

    btnToggle.addEventListener("click", (e) => {
      if (!isOpen) {
        btnToggle.style.transform = "rotate(-180deg)";
        showBlock();
      } else {
        btnToggle.style.transform = "rotate(0)";
        hiddenBlock();
      }
    });
  });
}
