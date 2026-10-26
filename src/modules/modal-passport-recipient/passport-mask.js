import IMask from "imask";

const PASSPORT_MASKS = [
  { selector: "#recipient-passport-series", mask: "00 00" },
  { selector: "#recipient-passport-number", mask: "000 000" },
];

export function passportMask() {
  PASSPORT_MASKS.forEach(({ selector, mask }) => {
    const input = document.querySelector(selector);
    if (input) IMask(input, { mask });
  });
}
