import gsap from "gsap";

export function circleSwapBasket() {
  const toggles = document.querySelectorAll(".modal-filters__select-link");
  if (!toggles.length) return;

  toggles.forEach((link) => {
    const circle = link.querySelector(
      ".modal-filters__select-link-radio-decor-circle",
    );
    const decor = link.querySelector(".modal-filters__select-link-radio-decor");
    if (!circle || !decor) return;

    link.addEventListener("click", (e) => {
      e.preventDefault();

      const decorW = decor.offsetWidth || 32;
      const circleW = circle.offsetWidth || 20;
      const dist = decorW - circleW - 2;

      const isActive = circle.classList.toggle("link-radio-decor-active");
      const showBonusDeduct = document.querySelector(
        ".basket__buy-bonus-deduct",
      );

      const checkbox = link.querySelector('input[type="checkbox"]');
      if (checkbox) checkbox.checked = isActive;

      gsap.to(circle, {
        x: isActive ? dist : 0,
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(decor, {
        backgroundColor: isActive
          ? "rgba(87, 154, 77, 1)"
          : "rgba(203, 203, 203, 1)",
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(showBonusDeduct, {
        height: isActive ? 26 : 0,
        duration: 0.3,
      });

      gsap.to(circle, {
        duration: 0.3,
        ease: "power2.out",
      });
    });
  });
}
