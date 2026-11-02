import gsap from "gsap";

export function historyAccordionAccordion() {
  const items = document.querySelectorAll(
    ".personal-account__content-points-history-items",
  );
  if (!items.length) return { init: () => {}, update: () => {} };

  const visibleCount = 3;
  const blockStates = new Map();

  const getGap = (itemsBlock) => {
    const style = window.getComputedStyle(itemsBlock);
    return parseInt(style.gap, 10) || 0;
  };

  const getCollapsedHeight = (historyItems, gap) => {
    let height = 0;
    for (let i = 0; i < visibleCount && i < historyItems.length; i++) {
      height += historyItems[i].offsetHeight;
    }
    return (
      height +
      Math.max(0, (Math.min(visibleCount, historyItems.length) - 1) * gap)
    );
  };

  const isVisible = (element) => {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  };

  const initBlock = (item) => {
    const itemsBlock = item.querySelector(
      ".personal-account__content-points-history-items-block",
    );
    const historyItems = item.querySelectorAll(
      ".personal-account__content-points-history-item",
    );
    const showMoreButton = item.querySelector(
      ".personal-account__content-points-history-show-more",
    );

    if (!itemsBlock || !historyItems.length || !showMoreButton) return;

    const hasOverflow = historyItems.length > visibleCount;

    if (!hasOverflow) {
      showMoreButton.style.display = "none";
      gsap.set(itemsBlock, { maxHeight: "none" });
      return;
    }

    showMoreButton.style.display = "";

    if (blockStates.has(item)) {
      const state = blockStates.get(item);
      applyState(item, state.isOpen);
      return;
    }

    const gap = getGap(itemsBlock);
    const state = {
      itemsBlock,
      historyItems,
      showMoreButton,
      gap,
      isOpen: false,
    };
    blockStates.set(item, state);

    showMoreButton.addEventListener("click", () => {
      state.isOpen = !state.isOpen;
      applyState(item, state.isOpen);
    });

    applyState(item, false);
  };

  const applyState = (item, isOpen) => {
    const state = blockStates.get(item);
    if (!state) return;

    const { itemsBlock, historyItems, gap, showMoreButton } = state;

    if (isOpen) {
      gsap.to(itemsBlock, {
        maxHeight: itemsBlock.scrollHeight,
        duration: 0.4,
        ease: "power2.inOut",
      });
      showMoreButton.classList.add("active");
    } else {
      if (!isVisible(itemsBlock)) {
        gsap.set(itemsBlock, {
          maxHeight: getCollapsedHeight(historyItems, gap),
        });
      } else {
        gsap.to(itemsBlock, {
          maxHeight: getCollapsedHeight(historyItems, gap),
          duration: 0.4,
          ease: "power2.inOut",
        });
      }
      showMoreButton.classList.remove("active");
    }
  };

  const init = () => {
    items.forEach((item) => initBlock(item));
  };

  const update = (index) => {
    const item = items[index];
    if (!item) return;
    initBlock(item);
  };

  return { init, update };
}
