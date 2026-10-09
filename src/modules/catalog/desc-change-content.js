import gsap from "gsap";

export function descChangeText() {
  const items = document.querySelectorAll(".catalog-card__desc-content");
  const MAX_HEIGHT = window.innerWidth < 992 ? 100 : 100;

  items.forEach((item) => {
    const text = item.querySelector(".catalog-card__desc-content__p");
    const button = item.querySelector(".catalog-card__desc-content__all");

    if (text.scrollHeight <= MAX_HEIGHT) {
      button.style.display = "none";
      return;
    }

    button.addEventListener("click", () => {
      const isExpanded =
        text.style.maxHeight && text.style.maxHeight !== `${MAX_HEIGHT}px`;

      if (isExpanded) {
        gsap.to(text, {
          maxHeight: MAX_HEIGHT,
          duration: 0.3,
          ease: "power2.out",
          onComplete: () => {
            text.style.maxHeight = "";
          },
        });
        button.textContent = "Развернуть";
      } else {
        gsap.to(text, {
          maxHeight: text.scrollHeight,
          duration: 0.3,
          ease: "power2.out",
        });
        button.textContent = "Свернуть";
      }
    });
  });
}
