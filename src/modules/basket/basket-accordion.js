import gsap from "gsap";

export function basketAccordion() {
  const items = document.querySelectorAll(".basket__buy-bonus-auth-footer");
  if (!items.length) return;

  items.forEach((item, index) => {
    const header = item.querySelector(".basket__buy-bonus-auth-footer-title");
    const options = item.querySelector(".basket__buy-bonus-auth-footer-dop");
    if (!header || !options) return;

    const arrow = header.querySelector("svg");
    let isOpen = false;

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
