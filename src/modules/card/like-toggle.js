export function likeToggle() {
  const likeBtns = document.querySelectorAll(".actions-fill-click");

  likeBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      btn.classList.toggle("is-active-fill-svg");
    });
  });
}
