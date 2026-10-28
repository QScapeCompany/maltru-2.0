export function initCodeInputs(container) {
  const inputs = Array.from(container.querySelectorAll("input"));

  inputs.forEach((input, index) => {
    input.addEventListener("input", () => {
      // оставляем только цифры
      input.value = input.value.replace(/\D/g, "").slice(-1);

      if (input.value.length >= input.maxLength) {
        const next = inputs[index + 1];
        if (next) next.focus();
      }
    });

    // Backspace на пустом поле — назад
    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !input.value && index > 0) {
        e.preventDefault();
        inputs[index - 1].focus();
        inputs[index - 1].value = "";
      }
    });

    input.addEventListener("paste", (e) => {
      e.preventDefault();

      const pasted = (e.clipboardData || window.clipboardData)
        .getData("text")
        .replace(/\D/g, "");
      if (!pasted) return;

      for (let i = 0; i < pasted.length && index + i < inputs.length; i++) {
        inputs[index + i].value = pasted[i];
      }

      const nextIndex = Math.min(index + pasted.length, inputs.length - 1);
      inputs[nextIndex].focus();
    });
  });
}
