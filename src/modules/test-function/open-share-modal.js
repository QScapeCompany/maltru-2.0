export function openModalShare() {
  const copyBtn = document.querySelector(
    ".school-brewer-recipes-details__main-share",
  );

  if (copyBtn) {
    const copyText = copyBtn.querySelector("p");

    copyBtn.addEventListener("click", (e) => {
      e.preventDefault();
      navigator.clipboard.writeText(window.location.href).then(() => {
        if (copyText) {
          const originalText = copyText.textContent;
          copyText.textContent = "Скопировано";
          setTimeout(() => {
            copyText.textContent = originalText;
          }, 2000);
        }
      });
    });
  }
}
