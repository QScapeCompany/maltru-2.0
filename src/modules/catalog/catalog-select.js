import gsap from "gsap";

export function catalogSelect() {
  const customSelect = document.querySelector(".custom-select.select-model");
  if (!customSelect) return;

  const header = customSelect.querySelector(".select-header");
  const desktopOptions = customSelect.querySelector(".select-options");
  const hiddenSelect = customSelect.querySelector(".hidden-select");
  const headerSvg =
    customSelect.querySelector(".select-header__svg") ||
    header?.querySelector("svg");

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
}
