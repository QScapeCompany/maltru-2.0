import gsap from "gsap";

const SUCCESS_TITLE = "Вы отписались от рассылки";
const SUCCESS_SUBTITLE =
  "Вам больше не будут приходить новости и специальные предложения";

function getToggleElements(toggleBlock) {
  const link = toggleBlock.querySelector(".modal-filters__select-link");
  const checkbox = toggleBlock.querySelector('input[type="checkbox"]');
  const circle = toggleBlock.querySelector(
    ".modal-filters__select-link-radio-decor-circle",
  );
  const decor = toggleBlock.querySelector(
    ".modal-filters__select-link-radio-decor",
  );
  return { link, checkbox, circle, decor };
}

function setToggleActive(toggleBlock, isActive) {
  const { checkbox, circle, decor } = getToggleElements(toggleBlock);
  if (!checkbox || !circle || !decor) return;

  checkbox.checked = isActive;
  circle.classList.toggle("link-radio-decor-active", isActive);

  const decorW = decor.offsetWidth || 32;
  const circleW = circle.offsetWidth || 20;
  const dist = decorW - circleW - 2;

  gsap.to(circle, {
    x: isActive ? dist : 0,
    duration: 0.3,
    ease: "power2.out",
  });

  gsap.to(decor, {
    backgroundColor: isActive
      ? "rgba(87, 154, 77, 1)"
      : "rgba(203, 203, 203, 1)",
    duration: 0.3,
    ease: "power2.out",
  });
}

function openModal(modal) {
  if (!modal) return;
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  if (!modal) return;
  modal.style.display = "none";
  document.body.style.overflow = "";
}

function addModalCloseHandlers(modal, onClose) {
  const handleEscape = (e) => {
    if (e.key === "Escape") {
      closeModal(modal);
      onClose?.();
      document.removeEventListener("keydown", handleEscape);
    }
  };

  modal
    .querySelectorAll("[data-close], .modal-personal-mailing-close")
    .forEach((closeBtn) => {
      closeBtn.addEventListener("click", () => {
        closeModal(modal);
        onClose?.();
        document.removeEventListener("keydown", handleEscape);
      });
    });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal(modal);
      onClose?.();
      document.removeEventListener("keydown", handleEscape);
    }
  });

  document.addEventListener("keydown", handleEscape);
}

function initPersonalMailingModal(toggleBlock) {
  const modal = document.querySelector(".modal-personal-mailing");
  if (!modal) return;

  const subscribeBtn = modal.querySelector(
    ".modal-personal-mailing__form-footer .btn-green",
  );

  subscribeBtn?.addEventListener("click", () => {
    setToggleActive(toggleBlock, true);
    closeModal(modal);
  });

  addModalCloseHandlers(modal);
}

function showUnsubscribeSuccess(container) {
  const title = container.querySelector(
    '.modal-unsubscribe-mailing__title:not([class*="success"])',
  );
  const subtitle = container.querySelector(
    '.modal-unsubscribe-mailing__subtitle:not([class*="success"])',
  );
  const footer = container.querySelector(".modal-unsubscribe-mailing__footer");

  if (title) title.style.display = "none";
  if (subtitle) subtitle.style.display = "none";
  if (footer) footer.style.display = "none";

  let successTitle = container.querySelector(
    ".modal-unsubscribe-mailing__success-title",
  );
  let successSubtitle = container.querySelector(
    ".modal-unsubscribe-mailing__success-subtitle",
  );

  if (!successTitle) {
    successTitle = document.createElement("p");
    successTitle.className =
      "modal-unsubscribe-mailing__title modal-unsubscribe-mailing__success-title";
    successTitle.textContent = SUCCESS_TITLE;
    container.insertBefore(
      successTitle,
      subtitle?.nextSibling || footer || null,
    );
  }
  successTitle.style.display = "";

  if (!successSubtitle) {
    successSubtitle = document.createElement("p");
    successSubtitle.className =
      "modal-unsubscribe-mailing__subtitle modal-unsubscribe-mailing__success-subtitle";
    successSubtitle.textContent = SUCCESS_SUBTITLE;
    container.insertBefore(successSubtitle, successTitle.nextSibling);
  }
  successSubtitle.style.display = "";
}

function hideUnsubscribeSuccess(container) {
  const title = container.querySelector(
    '.modal-unsubscribe-mailing__title:not([class*="success"])',
  );
  const subtitle = container.querySelector(
    '.modal-unsubscribe-mailing__subtitle:not([class*="success"])',
  );
  const footer = container.querySelector(".modal-unsubscribe-mailing__footer");

  if (title) title.style.display = "";
  if (subtitle) subtitle.style.display = "";
  if (footer) footer.style.display = "";

  const successTitle = container.querySelector(
    ".modal-unsubscribe-mailing__success-title",
  );
  const successSubtitle = container.querySelector(
    ".modal-unsubscribe-mailing__success-subtitle",
  );
  if (successTitle) successTitle.style.display = "none";
  if (successSubtitle) successSubtitle.style.display = "none";
}

function initUnsubscribeMailingModal(toggleBlock) {
  const modal = document.querySelector(".modal-unsubscribe-mailing");
  if (!modal) return;

  const container = modal.querySelector(
    ".modal-unsubscribe-mailing__container",
  );
  let isSuccessState = false;

  const resetState = () => {
    if (!isSuccessState || !container) return;
    isSuccessState = false;
    hideUnsubscribeSuccess(container);
  };

  const unsubscribeBtn = modal.querySelector(
    ".modal-unsubscribe-mailing__footer .btn-green",
  );

  unsubscribeBtn?.addEventListener("click", () => {
    if (!container) return;

    setToggleActive(toggleBlock, false);
    showUnsubscribeSuccess(container);
    isSuccessState = true;
  });

  modal
    .querySelectorAll(".modal-unsubscribe-mailing-close")
    .forEach((closeBtn) => {
      closeBtn.addEventListener("click", () => {
        closeModal(modal);
        resetState();
      });
    });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal(modal);
      resetState();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.style.display === "flex") {
      closeModal(modal);
      resetState();
    }
  });
}

export function initMailingCheckboxLogic() {
  const toggleBlocks = document.querySelectorAll(
    ".modal-personal-mailing-open",
  );
  if (!toggleBlocks.length) return;

  toggleBlocks.forEach((toggleBlock) => {
    const { link, checkbox } = getToggleElements(toggleBlock);
    if (!link || !checkbox) return;

    initPersonalMailingModal(toggleBlock);
    initUnsubscribeMailingModal(toggleBlock);

    link.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();

        if (checkbox.checked) {
          openModal(document.querySelector(".modal-unsubscribe-mailing"));
        } else {
          openModal(document.querySelector(".modal-personal-mailing"));
        }
      },
      { capture: true },
    );
  });
}
