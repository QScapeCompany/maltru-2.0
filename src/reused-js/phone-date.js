import IMask from "imask";

const MASK = "00.00.0000";
const PLACEHOLDER_CHAR = "_";
const DEFAULT_PLACEHOLDER = "ДД.ММ.ГГГГ";

const dateMask = () => {
  const elements = document.querySelectorAll(".date-input, .date-input-text");

  if (!elements.length) return;

  elements.forEach((item) => {
    const idlePlaceholder =
      item.getAttribute("data-placeholder") || DEFAULT_PLACEHOLDER;

    let mask = null;

    const destroyMask = () => {
      if (!mask) return;

      mask.destroy();
      mask = null;
      item.value = "";
      item.setAttribute("placeholder", idlePlaceholder);
    };

    const createMask = () => {
      if (mask) return;

      mask = IMask(item, {
        mask: MASK,
        lazy: false,
        placeholderChar: PLACEHOLDER_CHAR,
      });

      item.setAttribute("placeholder", DEFAULT_PLACEHOLDER);
    };

    item.setAttribute("placeholder", idlePlaceholder);

    item.addEventListener("focus", createMask);

    item.addEventListener("blur", () => {
      const digits = (mask?.unmaskedValue || "").replace(/\D/g, "");
      if (digits.length === 0) destroyMask();
    });

    item.addEventListener("click", () => {
      if (!mask && item.value) createMask();
    });
  });
};

export default dateMask;
