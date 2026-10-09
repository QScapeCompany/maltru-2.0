import gsap from "gsap";

export function modalCatalogCardMini() {
  const specifications = document.querySelector("#specifications");
  const headerNav = document.querySelector(".header-nav");
  const miniBlock = document.querySelector(".modal-catalog-card-mini");

  if (!specifications || !headerNav || !miniBlock) return;

  const DURATION = 0.4;
  const EASE = "power2.inOut";

  let isActive = false;
  let lastScrollY = window.scrollY;

  const reset = (el) => gsap.set(el, { maxHeight: "", overflow: "" });

  const animateTo = (el, props, onComplete) =>
    gsap.to(el, {
      ...props,
      duration: DURATION,
      ease: EASE,
      onComplete,
    });

  const activate = () => {
    if (isActive) return;
    isActive = true;

    gsap.killTweensOf([headerNav, miniBlock]);

    gsap.set(headerNav, {
      maxHeight: headerNav.offsetHeight,
      overflow: "hidden",
    });

    miniBlock.classList.add("modal-catalog-card-mini--active");
    const miniHeight = miniBlock.offsetHeight;
    gsap.set(miniBlock, { maxHeight: 0, overflow: "hidden" });

    animateTo(headerNav, { maxHeight: 0 }, () => {
      headerNav.classList.add("header-nav--hidden");
      reset(headerNav);
    });

    animateTo(miniBlock, { maxHeight: miniHeight }, () => reset(miniBlock));
  };

  const deactivate = () => {
    if (!isActive) return;
    isActive = false;

    gsap.killTweensOf([headerNav, miniBlock]);

    headerNav.classList.remove("header-nav--hidden");
    const headerHeight = headerNav.offsetHeight;
    gsap.set(headerNav, { maxHeight: 0, overflow: "hidden" });

    gsap.set(miniBlock, { overflow: "hidden" });

    animateTo(headerNav, { maxHeight: headerHeight }, () => reset(headerNav));

    animateTo(miniBlock, { maxHeight: 0 }, () => {
      miniBlock.classList.remove("modal-catalog-card-mini--active");
      reset(miniBlock);
    });
  };

  const update = () => {
    const scrollY = window.scrollY;
    const isScrollingDown = scrollY > lastScrollY;
    lastScrollY = scrollY;

    const specsTop = specifications.getBoundingClientRect().top;
    const headerIsFixed = headerNav.classList.contains("header-nav--fixed");

    if (isScrollingDown) {
      if (!isActive && headerIsFixed && specsTop <= 0) {
        activate();
      }
    } else if (isActive && specsTop > 0) {
      deactivate();
    }
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}
