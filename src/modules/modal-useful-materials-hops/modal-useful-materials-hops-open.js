const FALLBACK = "—";

function setValue(container, field, value) {
  const element = container.querySelector(`[data-modal-field="${field}"]`);
  if (!element) return;

  element.textContent = value || FALLBACK;
}

function fillAromaItems(container, items) {
  const wrapper = container.querySelector('[data-modal-field="aromaItems"]');
  if (!wrapper) return;

  wrapper.textContent = "";

  if (!items || items.length === 0) {
    wrapper.textContent = FALLBACK;
    return;
  }

  items.forEach(({ aromaName }) => {
    const item = document.createElement("div");
    item.className = "modal-useful-materials-hops__aroma-item";
    item.textContent = aromaName;
    wrapper.appendChild(item);
  });
}

export function modalUsefulMaterialsHopsOpen(hopsData = []) {
  const modal = document.querySelector(".modal-useful-materials-hops");
  if (!modal) return;

  const content = modal.querySelector(
    ".modal-useful-materials-hops__container-content",
  );
  const btnOpenSearch = document.querySelectorAll(
    ".modal-useful-materials-hops-open",
  );
  const btnCloseSearch = document.querySelectorAll(
    ".modal-useful-materials-hops-close",
  );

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
    btn?.addEventListener("click", (e) => {
      e.preventDefault();

      const hopName = btn.dataset.hopName?.trim().toLowerCase();
      const hop =
        hopsData.find((item) => item.name?.trim().toLowerCase() === hopName) ??
        null;

      if (content) {
        setValue(content, "name", hop?.name);
        setValue(content, "regions", hop?.regions);
        setValue(content, "aAcids", hop?.aAcids);
        setValue(content, "type", hop?.type);
        setValue(content, "aromaDescription", hop?.aromaDescription);
        fillAromaItems(content, hop?.aromaItems);
        setValue(content, "analogues", hop?.analogues);
        setValue(content, "application", hop?.application);
      }

      modal.style.display = "flex";
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", handleEscape);
    });
  });

  btnCloseSearch.forEach((btnClose) => {
    btnClose?.addEventListener("click", closeModal);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}
