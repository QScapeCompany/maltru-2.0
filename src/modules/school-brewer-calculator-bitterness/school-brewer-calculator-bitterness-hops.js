export function initBitternessHops() {
  const section = document.querySelector(
    ".school-brewer-calculators-bitterness",
  );
  if (!section) return;

  const items = section.querySelectorAll(
    ".school-brewer-calculators-bitterness__computation-hops-item",
  );
  const moreBtn = section.querySelector(
    ".school-brewer-calculators-bitterness__computation-hops-more",
  );

  if (!items.length || !moreBtn) return;

  let visibleCount = 1;

  function updateVisibility() {
    items.forEach((item, index) => {
      item.style.display = index < visibleCount ? "flex" : "none";
    });

    moreBtn.style.display = visibleCount >= items.length ? "none" : "";
  }

  updateVisibility();

  moreBtn.addEventListener("click", () => {
    if (visibleCount < items.length) {
      visibleCount += 1;
      updateVisibility();
    }
  });
}
