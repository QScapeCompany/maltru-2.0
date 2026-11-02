import gsap from "gsap";

export function filtersAccordion() {
  const items = document.querySelectorAll(
    ".personal-account__content-points-history-items",
  );
  if (!items.length) return;

  items.forEach((item, index) => {
    const header = item.querySelector(
      ".personal-account__content-points-history-item",
    );
    const options = item.querySelector(
      ".personal-account__content-points-history-show-more",
    );
    if (!header || !options) return;

    const arrow = header.querySelector("svg");
    let isOpen = false;

    if (index < 2) {
      isOpen = true;
      gsap.set(options, { maxHeight: options.scrollHeight });
      if (arrow) gsap.set(arrow, { rotate: 180 });
    }

    header.addEventListener("click", () => {
      if (isOpen) {
        gsap.to(options, {
          maxHeight: 0,
          duration: 0.4,
          ease: "power2.inOut",
        });
        if (arrow) {
          gsap.to(arrow, {
            rotate: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        }
      } else {
        gsap.to(options, {
          maxHeight: options.scrollHeight,
          duration: 0.4,
          ease: "power2.inOut",
        });
        if (arrow) {
          gsap.to(arrow, {
            rotate: 180,
            duration: 0.3,
            ease: "power2.out",
          });
        }
      }

      isOpen = !isOpen;
    });
  });
}
