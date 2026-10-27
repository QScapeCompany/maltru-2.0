import gsap from "gsap";
import { clearOtherRecipient } from "../order-placement/other-recipient.js";

export function otherPeopleAccordion() {
  const items = document.querySelectorAll(
    ".order-placement__recipient-other-people",
  );
  if (!items.length) return;

  items.forEach((item) => {
    const input = item.querySelector(".modification-option input");
    const options = item.querySelector(
      ".order-placement__recipient-other-people-body",
    );
    if (!input || !options) return;

    const toggle = (isOpen) => {
      gsap.to(options, {
        height: isOpen ? "auto" : 0,
        duration: 0.4,
        ease: "power2.inOut",
      });
    };

    if (input.checked) gsap.set(options, { height: "auto" });

    input.addEventListener("change", () => {
      if (!input.checked) clearOtherRecipient();
      toggle(input.checked);
    });
  });
}
