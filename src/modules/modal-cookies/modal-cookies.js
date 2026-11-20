import { getCookie, setCookie } from "../test-function/modal-town-your.js";

export function checkCookies() {
  const modal = document.getElementById("cookiesModal");
  const acceptBtn = document.getElementById("cookiesAccept");
  const closeBtn = document.getElementById("cookiesClose");

  if (!modal) return;
  if (!acceptBtn) return;

  function updateCookieModal() {
    const cookiesAccepted = getCookie("cookiesAccepted");
    console.log("cookiesAccept", cookiesAccepted);

    if (cookiesAccepted === "true") {
      modal.classList.remove("show");
      console.log("Модалка кук скрыта");
    } else {
      modal.classList.add("show");
      console.log("Модалка кук показана");
    }
  }

  // Инициализация: если нет куки - создаём со значением false
  if (!getCookie("cookiesAccepted")) {
    setCookie("cookiesAccepted", "false");
    console.log("Создана кука cookiesAccepted=false");
  }

  updateCookieModal();

  // Общий обработчик «закрыть / принять»
  function acceptCookies(source) {
    setCookie("cookiesAccepted", "true");
    console.log(`Кука установлена в true (${source})`);

    updateCookieModal();

    const event = new CustomEvent("cookiesAccepted");
    document.dispatchEvent(event);
  }

  // Кнопка «Хорошо»
  acceptBtn.addEventListener("click", () => acceptCookies("accept"));

  // Кнопка закрытия (крестик)
  if (closeBtn) {
    closeBtn.addEventListener("click", () => acceptCookies("close"));
  }
}
