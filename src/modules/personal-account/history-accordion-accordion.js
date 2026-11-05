import gsap from "gsap";

const VISIBLE_COUNT = 3;

const initializedAccordions = new WeakSet();

function getCollapsedHeight(itemsBlock) {
  const items = itemsBlock.querySelectorAll(
    ".personal-account__content-points-history-item",
  );
  const gap = parseFloat(window.getComputedStyle(itemsBlock).rowGap) || 0;
  const count = Math.min(VISIBLE_COUNT, items.length);

  let height = 0;
  for (let i = 0; i < count; i++) {
    height += items[i].offsetHeight;
  }

  return height + Math.max(0, count - 1) * gap;
}

function setButtonText(button, isOpen) {
  const textNode = button.childNodes[0];
  if (textNode && textNode.nodeType === 3) {
    textNode.textContent = isOpen ? "Скрыть" : "Показать ещё";
  }
}

function initAccordion(content) {
  if (initializedAccordions.has(content)) return;

  const itemsBlock = content.querySelector(
    ".personal-account__content-points-history-items-block",
  );
  const showMore = content.querySelector(
    ".personal-account__content-points-history-show-more",
  );

  if (!itemsBlock || !showMore) return;

  const items = itemsBlock.querySelectorAll(
    ".personal-account__content-points-history-item",
  );

  if (items.length <= VISIBLE_COUNT) {
    showMore.style.display = "none";
    return;
  }

  showMore.style.display = "";
  gsap.set(itemsBlock, { height: getCollapsedHeight(itemsBlock) });
  initializedAccordions.add(content);

  let isOpen = false;

  showMore.addEventListener("click", () => {
    if (isOpen) {
      gsap.to(itemsBlock, {
        height: getCollapsedHeight(itemsBlock),
        duration: 0.4,
        ease: "power2.inOut",
      });
    } else {
      gsap.to(itemsBlock, {
        height: itemsBlock.scrollHeight,
        duration: 0.4,
        ease: "power2.inOut",
      });
    }

    isOpen = !isOpen;
    setButtonText(showMore, isOpen);
  });
}

export function personalAccountHistoryTabs({ onTabChange } = {}) {
  const tabButtons = document.querySelectorAll(
    ".personal-account__content-points-history-tab",
  );
  const tabContent = document.querySelectorAll(
    ".personal-account__content-points-history-items",
  );

  if (!tabButtons.length || !tabContent.length) return { init: () => {} };

  function showTab(index) {
    if (index < 0 || index >= tabButtons.length) return;

    tabContent.forEach((content) => {
      content.style.display = "none";
      content.classList.remove(
        "personal-account__content-points-history-items-active",
      );
    });

    tabButtons.forEach((button) => {
      button.classList.remove(
        "personal-account__content-points-history-tab-active",
      );
    });

    const activeContent = tabContent[index];
    activeContent.style.display = "flex";
    activeContent.classList.add(
      "personal-account__content-points-history-items-active",
    );
    tabButtons[index].classList.add(
      "personal-account__content-points-history-tab-active",
    );

    initAccordion(activeContent);

    if (onTabChange) {
      onTabChange(index);
    }
  }

  function init() {
    tabButtons.forEach((button, index) => {
      button.addEventListener("click", () => showTab(index));
    });

    showTab(0);
  }

  return { init, showTab };
}
