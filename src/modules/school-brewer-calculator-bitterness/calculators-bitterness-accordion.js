import gsap from "gsap";

export function calculatorsBitternessAccordion() {
  const blockDeliveryItems = document.querySelectorAll(
    ".school-brewer-calculators-bitterness__how",
  );

  if (blockDeliveryItems.length === 0) {
    return;
  }

  blockDeliveryItems.forEach((blockDeliveryItem) => {
    const btnToggle = blockDeliveryItem.querySelector(
      ".school-brewer-calculators-bitterness__how-header",
    );
    const btnSvgToggle = blockDeliveryItem.querySelector(
      ".school-brewer-calculators-bitterness__how-header svg",
    );
    const blockAnimator = blockDeliveryItem.querySelector(
      ".school-brewer-calculators-bitterness__how-body",
    );

    let isOpen = false;

    const showBlock = () => {
      gsap.to(blockAnimator, {
        height: "auto",
        duration: 0.4,
        ease: "power2.inOut",
      });

      blockDeliveryItem.classList.add(
        "school-brewer-calculators-bitterness-active",
      );
      isOpen = true;
    };

    const hiddenBlock = () => {
      gsap.to(blockAnimator, {
        height: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });

      blockDeliveryItem.classList.remove(
        "school-brewer-calculators-bitterness-active",
      );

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
