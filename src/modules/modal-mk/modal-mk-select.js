import gsap from "gsap";

function initSelect(customSelect) {
  const header = customSelect.querySelector(".select-header");
  const desktopOptions = customSelect.querySelector(".select-options");
  const hiddenSelect = customSelect.querySelector(".hidden-select");
  const headerSvg =
    customSelect.querySelector(".select-header__svg") ||
    header?.querySelector("svg");
  const extraBlock = customSelect.nextElementSibling?.classList.contains(
    "modal-mk__form-contact-data-item",
  )
    ? customSelect.nextElementSibling
    : null;

  if (!header || !desktopOptions) return;

  let isOpen = false;

  function applyActiveStyles() {
    header.style.borderColor = "black";
    if (headerSvg) {
      headerSvg.style.transform = "rotate(180deg)";
      headerSvg.style.stroke = "rgba(98, 108, 119, 1)";
    }
  }

  function resetStyles() {
    header.style.borderColor = "rgba(224, 224, 224, 1)";
    if (headerSvg) {
      headerSvg.style.transform = "";
      headerSvg.style.stroke = "#E0E0E0";
    }
  }

  function updateActiveState() {
    const selectedValue = header.querySelector(".selected-value");
    if (!selectedValue) return;

    const isFilled = selectedValue.textContent.trim() !== "Выберите ответ";
    customSelect.classList.toggle("active", isFilled);

    selectedValue.classList.toggle("selected-value-not", !isFilled);
    selectedValue.classList.toggle("selected-value-active", isFilled);
  }

  function updateExtraBlock(value) {
    if (!extraBlock) return;

    const isVkBlock = extraBlock.classList.contains(
      "modal-mk__form-contact-data-item-vk",
    );
    const isTextareaBlock = extraBlock.classList.contains(
      "modal-mk__form-contact-data-item-textarea",
    );

    const shouldShow =
      (isVkBlock && value === "mkVk") ||
      (isTextareaBlock && value === "mkLearnOther");

    if (shouldShow) {
      gsap.to(extraBlock, {
        height: extraBlock.scrollHeight,
        duration: 0.4,
        ease: "power2.inOut",
      });
    } else {
      gsap.to(extraBlock, {
        height: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });
    }
  }

  function openDesktop() {
    gsap.killTweensOf(desktopOptions);
    gsap.set(desktopOptions, { display: "flex" });
    gsap.fromTo(
      desktopOptions,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" },
    );
    applyActiveStyles();
    isOpen = true;
  }

  function closeDesktop() {
    gsap.killTweensOf(desktopOptions);
    gsap.to(desktopOptions, {
      opacity: 0,
      y: -10,
      duration: 0.2,
      ease: "power2.out",
      onComplete: () => {
        desktopOptions.style.display = "none";
      },
    });
    resetStyles();
    isOpen = false;
  }

  function toggleDesktop() {
    if (isOpen) closeDesktop();
    else openDesktop();
  }

  header.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleDesktop();
  });

  desktopOptions.querySelectorAll(".option").forEach((option) => {
    option.addEventListener("click", (e) => {
      e.stopPropagation();
      const value = option.getAttribute("data-value");
      const text = option.textContent;
      const selectedValue = header.querySelector(".selected-value");
      if (selectedValue) selectedValue.textContent = text;
      if (hiddenSelect) hiddenSelect.value = value;
      closeDesktop();
      updateActiveState();
      updateExtraBlock(value);
      hiddenSelect?.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });

  document.addEventListener("click", (e) => {
    if (isOpen && !customSelect.contains(e.target)) {
      closeDesktop();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) {
      closeDesktop();
    }
  });

  // Инициализация состояния при загрузке
  updateActiveState();
  const initialValue = hiddenSelect?.value;
  if (initialValue) {
    updateExtraBlock(initialValue);
  }
}

export function modalMkSelect() {
  const modal = document.querySelector(".modal-mk");
  if (!modal) return;

  modal.querySelectorAll(".custom-select.select-model").forEach(initSelect);
}

export function calculatorsBitternessSelect() {
  document.querySelectorAll(".custom-select.select-model").forEach(initSelect);
}
