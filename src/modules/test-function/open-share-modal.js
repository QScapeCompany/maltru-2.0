export function openModalShare() {
  const copyBtn = document.querySelectorAll(
    ".school-brewer-recipes-details__main-share",
  );

  if (copyBtn.length > 0) {
    copyBtn.forEach((el) => {
      el.addEventListener("click", (e) => {
        const copyText = el.querySelector("p");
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
    });
  }
}
