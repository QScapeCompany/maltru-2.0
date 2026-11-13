import gsap from "gsap";

export function modalSchoolBrewerSearch() {
  const modal = document.querySelector(".modal-school-brewer-search");
  const modalContainer = document.querySelector(
    ".modal-school-brewer-search__container",
  );
  const modalContainerBlock = document.querySelector(
    ".modal-school-brewer-search__content",
  );
  const btnOpenSearch = document.querySelectorAll(".modal-school-brewer-search-open");

  if (!modal || !modalContainer) return;

  const closeModal = () => {
    // Анимируем к 0, но фиксируем текущую высоту, чтобы было от чего анимировать
    gsap.to(modalContainer, {
      height: 0,
      duration: 0.4,
      ease: "power2.inOut",
      onComplete: () => {
        modal.style.display = "none";
        document.body.style.overflow = "";
        modalContainer.style.height = ""; // сброс, чтобы в следующий раз измерить заново
      },
    });

    document.removeEventListener("keydown", handleEscape);
  };

  const handleEscape = (e) => {
    if (e.key === "Escape") closeModal();
  };

  const openModal = () => {
    // 1. Показываем модалку, но высоту пока 0
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";

    // 2. Сбрасываем высоту, чтобы браузер посчитал реальную (max-content)
    modalContainer.style.height = "auto";

    // 3. Измеряем реальную высоту контента
    const targetHeight = modalContainerBlock.scrollHeight;

    // 4. Ставим 0 и анимируем к измеренной высоте
    gsap.set(modalContainer, { height: 0 });
    gsap.to(modalContainer, {
      height: targetHeight,
      duration: 0.4,
      ease: "power2.inOut",
      onComplete: () => {
        // После анимации снимаем фиксированную высоту,
        // чтобы контент мог менять высоту (например, при ресайзе)
        modalContainer.style.height = "auto";
      },
    });

    document.addEventListener("keydown", handleEscape);
  };

  btnOpenSearch.forEach((btn) => {
    btn?.addEventListener("click", (e) => {
      e.preventDefault();
      openModal();
    });
  });

  document.querySelectorAll(".modal-school-brewer-search-close").forEach((btn) => {
    btn?.addEventListener("click", closeModal);
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}
