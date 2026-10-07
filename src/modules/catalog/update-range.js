export function updateRange() {
  const rangeContainers = document.querySelectorAll(".range");

  if (!rangeContainers.length) return;

  rangeContainers.forEach((container) => {
    const inputs = container.querySelectorAll(".range-input");
    if (inputs.length < 2) return;

    const input1 = inputs[0]; // Левый ползунок
    const input2 = inputs[1]; // Правый ползунок

    const outputs = container.querySelectorAll(".range-output");
    const output1 = outputs[0];
    const output2 = outputs[1];

    const powerBlock = container.closest(".catalog-main__power");
    const inputsBlock =
      container.closest(".modal-filters__item-modifications-options") ||
      powerBlock;

    const footerMinText = powerBlock?.querySelector(".footer-min");
    const footerMaxText = powerBlock?.querySelector(".footer-max");

    const inputMinText = inputsBlock?.querySelector(".power-input-min");
    const inputMaxText = inputsBlock?.querySelector(".power-input-max");

    function updateSlider(changedInput) {
      let val1 = parseInt(input1.value, 10);
      let val2 = parseInt(input2.value, 10);
      const min = parseInt(input1.min, 10);
      const max = parseInt(input1.max, 10);

      if (val1 > val2) {
        if (changedInput === input1) {
          val1 = val2;
          input1.value = val1;
        } else {
          val2 = val1;
          input2.value = val2;
        }
      }

      const percent1 = ((val1 - min) / (max - min)) * 100;
      const percent2 = ((val2 - min) / (max - min)) * 100;

      container.style.setProperty("--progress-left", `${percent1}%`);
      container.style.setProperty("--progress-right", `${100 - percent2}%`);

      if (output1) {
        output1.value = val1;
        output1.style.setProperty("--value", percent1);
      }
      if (output2) {
        output2.value = val2;
        output2.style.setProperty("--value", percent2);
      }

      if (footerMinText) footerMinText.textContent = `${val1} кВт`;
      if (footerMaxText) footerMaxText.textContent = `${val2} кВт`;
      if (inputMinText) inputMinText.value = val1;
      if (inputMaxText) inputMaxText.value = val2;
    }

    function handleTextInput(changedTextInput) {
      let rawValue = changedTextInput.value.replace(/\D/g, "");
      let val = parseInt(rawValue, 10);

      const min = parseInt(input1.min, 10);
      const max = parseInt(input1.max, 10);

      if (isNaN(val) || val < min) {
        val = min;
      }
      if (val > max) {
        val = max;
      }
      changedTextInput.value = val;

      if (changedTextInput === inputMinText) {
        input1.value = val;
        updateSlider(input1);
      } else {
        input2.value = val;
        updateSlider(input2);
      }
    }

    input1.addEventListener("input", () => updateSlider(input1));
    input2.addEventListener("input", () => updateSlider(input2));

    if (inputMinText) {
      inputMinText.addEventListener("input", () =>
        handleTextInput(inputMinText),
      );
    }
    if (inputMaxText) {
      inputMaxText.addEventListener("input", () =>
        handleTextInput(inputMaxText),
      );
    }
  });
}

export function addClassForClick() {
  const checkboxes = document.querySelectorAll(".checkbox");

  checkboxes.forEach((container) => {
    const input = container.querySelector('input[type="checkbox"]');
    if (!input) return;

    const updateClass = () => {
      container.classList.toggle("checkbox-active-catalog", input.checked);
    };

    input.addEventListener("change", updateClass);
  });
}
