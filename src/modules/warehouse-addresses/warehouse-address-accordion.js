import gsap from "gsap";

export function warehouseAddressAccordion(root, options = {}) {
  const { onOpen, onClose } = options;
  let itemsContainer = root.querySelector(".warehouse-addresses__items");
  const controllers = new Map();
  let openItem = null;
  let activeItem = null;

  function bindItems() {
    if (!itemsContainer) return;

    controllers.clear();
    openItem = null;

    itemsContainer
      .querySelectorAll(".warehouse-addresses__item")
      .forEach((item) => {
        const btnToggle = item.querySelector(
          ".warehouse-addresses__item-show-more",
        );
        const blockAnimator = item.querySelector(
          ".warehouse-addresses__item-body",
        );
        const id = item.dataset.warehouseId;

        if (!btnToggle || !blockAnimator || !id) return;

        let isOpen = false;

        const showBlock = (options = {}) => {
          gsap.to(blockAnimator, {
            height: "auto",
            duration: 0.4,
            ease: "power2.inOut",
          });
          btnToggle.style.transform = "rotate(-180deg)";
          isOpen = true;
          item.classList.add("warehouse-addresses__item--open");
          if (onOpen) onOpen(id, item, options);
        };

        const hiddenBlock = () => {
          gsap.to(blockAnimator, {
            height: 0,
            duration: 0.4,
            ease: "power2.inOut",
          });
          btnToggle.style.transform = "rotate(0)";
          isOpen = false;
          item.classList.remove("warehouse-addresses__item--open");
          if (onClose) onClose(id, item);
        };

        controllers.set(id, {
          show: showBlock,
          hide: hiddenBlock,
          isOpen: () => isOpen,
          element: item,
        });

        btnToggle.addEventListener("click", () => {
          if (!isOpen) {
            if (openItem && openItem !== item) {
              const openId = openItem.dataset.warehouseId;
              controllers.get(openId)?.hide();
            }

            showBlock({ source: "user" });
            openItem = item;
          } else {
            hiddenBlock();
            openItem = null;
          }
        });
      });
  }

  bindItems();

  return {
    open(id, options = {}) {
      const controller = controllers.get(id);
      if (!controller) return;

      if (openItem && openItem !== controller.element) {
        const openId = openItem.dataset.warehouseId;
        controllers.get(openId)?.hide();
      }

      controller.show(options);
      openItem = controller.element;

      if (options.scrollIntoView !== false) {
        controller.element.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    },
    closeAll() {
      if (openItem) {
        const openId = openItem.dataset.warehouseId;
        controllers.get(openId)?.hide();
        openItem = null;
      }
    },
    setActive(id) {
      if (activeItem) {
        activeItem.classList.remove("warehouse-addresses__item-active");
      }
      const controller = controllers.get(id);
      if (controller) {
        controller.element.classList.add("warehouse-addresses__item-active");
        activeItem = controller.element;
      }
    },
    clearActive() {
      if (activeItem) {
        activeItem.classList.remove("warehouse-addresses__item-active");
        activeItem = null;
      }
    },
    rebind(newContainer) {
      if (newContainer) {
        itemsContainer = newContainer;
      }
      this.closeAll();
      this.clearActive();
      bindItems();
    },
  };
}
