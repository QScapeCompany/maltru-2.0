import gsap from "gsap";

export function faqAccordion() {
  const blockDeliveryItems = document.querySelectorAll(".faq__content-item");

  if (blockDeliveryItems.length === 0) {
    return;
  }

  blockDeliveryItems.forEach((blockDeliveryItem) => {
    const btnToggle = blockDeliveryItem.querySelector(
      ".faq__content-item-header",
    );
    const btnSvgToggle = blockDeliveryItem.querySelector(
      ".faq__content-item-header svg",
    );
    const blockAnimator = blockDeliveryItem.querySelector(
      ".faq__content-item-body",
    );

    let isOpen = false;

    const showBlock = () => {
      gsap.to(blockAnimator, {
        height: "auto",
        duration: 0.4,
        ease: "power2.inOut",
      });

      blockDeliveryItem.classList.add("faq__content-item-active");
      isOpen = true;
    };

    const hiddenBlock = () => {
      gsap.to(blockAnimator, {
        height: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });

      blockDeliveryItem.classList.remove("faq__content-item-active");

      isOpen = false;
    };

    btnToggle.addEventListener("click", (e) => {
      if (!isOpen) {
        btnSvgToggle.style.transform = "rotate(-180deg)";
        showBlock();
      } else {
        btnSvgToggle.style.transform = "rotate(0)";
        hiddenBlock();
      }
    });
  });
}
