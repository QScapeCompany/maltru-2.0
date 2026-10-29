export function modalAuthOpen() {
  const modal = document.querySelector(".modal-registration");
  const btnOpenSearch = document.querySelectorAll(".modal-registration-open");

  if (!modal) return;

  // --- переключение шагов ---
  const goToStep = (handle, stepName) => {
    const blocks = modal.querySelectorAll("[data-auth-handle]");

    blocks.forEach((block) => {
      const isTarget = block.dataset.authHandle === handle;
      block.hidden = !isTarget;

      if (isTarget) {
        block.querySelectorAll("[data-step]").forEach((step) => {
          step.hidden = step.dataset.step !== stepName;
        });
      }
    });

    const firstInput = modal.querySelector(
      `[data-auth-handle="${handle}"] [data-step="${stepName}"] input`,
    );
    firstInput?.focus();
  };

  const findHandleForStep = (stepName) => {
    const step = modal.querySelector(
      `[data-auth-handle] [data-step="${stepName}"]`,
    );
    return step?.closest("[data-auth-handle]")?.dataset.authHandle;
  };

  // --- переходы внутри модалки ---
  modal.addEventListener("click", (e) => {
    const backBtn = e.target.closest("[data-back]");
    if (backBtn) {
      const stepName = backBtn.dataset.back;
      const handle =
        backBtn.dataset.backHandle ||
        findHandleForStep(stepName) ||
        backBtn.closest("[data-auth-handle]").dataset.authHandle;
      goToStep(handle, stepName);
      return;
    }

    const nextBtn = e.target.closest("[data-next]");
    if (nextBtn) {
      const handle =
        nextBtn.dataset.nextHandle ||
        nextBtn.closest("[data-auth-handle]").dataset.authHandle;
      goToStep(handle, nextBtn.dataset.next);
    }
  });

  // --- ваш код без изменений ---
  const closeModal = () => {
    modal.style.display = "none";
    document.body.style.overflow = "";
    document.removeEventListener("keydown", handleEscape);
  };

  const handleEscape = (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  };

  btnOpenSearch.forEach((btn) => {
    const btnCloseSearch = document.querySelectorAll(
      ".modal-registration-close",
    );

    btn?.addEventListener("click", (e) => {
      e.preventDefault();
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleEscape);

      const handle = btn.dataset.openAuth || "registration";
      const step = btn.dataset.openStep || "phone";
      goToStep(handle, step);
    });

    btnCloseSearch.forEach((btnClose) => {
      btnClose?.addEventListener("click", closeModal);
    });

    modal?.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  });

  return { close: closeModal };
}
