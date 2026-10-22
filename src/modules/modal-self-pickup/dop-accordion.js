import gsap from "gsap";

export function dopAccordion() {
  const items = document.querySelectorAll(".modal-self-pickup__item");
  console.log(items);
  if (!items.length) return;
  items.forEach((item, index) => {
    const header = item.querySelector(".modal-self-pickup__item-title button");
    const options = item.querySelector(".modal-self-pickup__item-body");
    if (!header || !options) return;

    console.log(options);

    console.log(header);

    const arrow = header.querySelector("svg");
    let isOpen = false;

    header.addEventListener("click", () => {
      if (isOpen) {
        gsap.to(options, {
          height: 0,
          marginTop: "0px",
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
          height: "auto",
          marginTop: "33px",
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
