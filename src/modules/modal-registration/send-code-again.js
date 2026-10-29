export function sendCodeAgain() {
  let startTime = 10;
  const textTimer = document.getElementById("countdown");
  const blockIncorrectCode = document.querySelector(
    ".modal-registration__step-code-incorrect",
  );
  const blockSendCodeAgain = document.querySelector(
    ".modal-registration__step-code-again",
  );

  if (!textTimer || !blockSendCodeAgain || !blockIncorrectCode) {
    return;
  }

  const format = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${String(sec).padStart(2, "0")}`;
  };

  textTimer.textContent = format(startTime);

  const timer = setInterval(() => {
    startTime--;

    if (startTime <= 0) {
      textTimer.textContent = '0:00';
      clearInterval(timer);
      textTimer.style.display = "none";
      blockIncorrectCode.style.display = "none";
      blockSendCodeAgain.style.display = "flex";
      return;
    }

    textTimer.textContent = format(startTime);
  }, 1000);
}
