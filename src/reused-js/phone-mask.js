import IMask from "imask";

const MASK = "+{7} (000) 000-00-00";
const PLACEHOLDER_CHAR = "_";
const DEFAULT_PLACEHOLDER = "+7 (___) ___-__-__";

const phoneMask = () => {
  const elements = document.querySelectorAll(".phone-input, .phone-input-text");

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

      if (!item.value) {
        mask.updateValue("+7");
        item.setSelectionRange?.("+7".length, "+7".length);
      }
    };

    item.setAttribute("placeholder", idlePlaceholder);

    item.addEventListener("focus", createMask);

    item.addEventListener("blur", () => {
      const digits = (mask?.unmaskedValue || "").replace(/\D/g, "");
      if (digits.length <= 1) destroyMask();
    });

    item.addEventListener("click", () => {
      if (!mask && item.value) createMask();
    });
  });
};

export default phoneMask;
