import gsap from "gsap";

const VISIBLE_COUNT = 10;

const initializedAccordions = new WeakSet();

function getCollapsedHeight(itemsBlock) {
  const items = itemsBlock.querySelectorAll(".documents__item");
  const count = Math.min(VISIBLE_COUNT, items.length);

  if (count === 0) return 0;

  // Сбрасываем inline-высоту, чтобы offsetHeight отражала реальную высоту контента
  const originalHeight = itemsBlock.style.height;
  itemsBlock.style.height = "auto";

  // Временно скрываем лишние элементы, чтобы измерить реальную высоту сетки
  const originalDisplay = [];

  items.forEach((item, index) => {
    originalDisplay.push(item.style.display);
    if (index >= count) {
      item.style.display = "none";
    } else {
      item.style.display = "";
    }
  });

  const height = itemsBlock.offsetHeight;

  items.forEach((item, index) => {
    item.style.display = originalDisplay[index];
  });

  itemsBlock.style.height = originalHeight;

  return height;
}

function setButtonText(button, isOpen) {
  const textNode = button.childNodes[0];
  if (textNode && textNode.nodeType === 3) {
    textNode.textContent = isOpen ? "Скрыть" : "Показать ещё";
  }
}

export function initDocumentsAccordion(content) {
  if (initializedAccordions.has(content)) return;

  const itemsBlock = content.querySelector(".documents__items");
  const showMore = content.querySelector(".documents__block-show-more");

  if (!itemsBlock || !showMore) return;

  const items = itemsBlock.querySelectorAll(".documents__item");

  if (items.length <= VISIBLE_COUNT) {
    showMore.style.display = "none";
    return;
  }

  showMore.style.display = "";

  function setInitialHeight() {
    gsap.set(itemsBlock, { height: getCollapsedHeight(itemsBlock) });
  }

  function updateHeight(isOpen) {
    gsap.to(itemsBlock, {
      height: isOpen ? itemsBlock.scrollHeight : getCollapsedHeight(itemsBlock),
      duration: 0.4,
      ease: "power2.inOut",
    });
  }

  setInitialHeight();
  initializedAccordions.add(content);

  let isOpen = false;

  showMore.addEventListener("click", () => {
    isOpen = !isOpen;
    updateHeight(isOpen);
    setButtonText(showMore, isOpen);
  });

  // Пересчитываем высоту после загрузки картинок и при ресайзе
  window.addEventListener("load", () => {
    if (!isOpen) {
      setInitialHeight();
    }
  });

  window.addEventListener("resize", () => {
    if (!isOpen) {
      setInitialHeight();
    }
  });
}
