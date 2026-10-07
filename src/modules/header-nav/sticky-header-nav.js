export function stickyHeaderNav() {
  const headerNav = document.querySelector(".header-nav");

  if (!headerNav || !headerNav.parentNode) return;

  const placeholder = document.createElement("div");
  placeholder.className = "header-nav__placeholder";
  placeholder.style.display = "none";
  headerNav.parentNode.insertBefore(placeholder, headerNav);

  let isFixed = false;

  const getOriginTop = () => {
    const anchor = isFixed ? placeholder : headerNav;

    return anchor.getBoundingClientRect().top + window.scrollY;
  };

  const fixHeader = () => {
    placeholder.style.height = `${headerNav.offsetHeight}px`;
    placeholder.style.display = "block";
    headerNav.classList.add("header-nav--fixed");
    isFixed = true;
  };

  const unfixHeader = () => {
    headerNav.classList.remove("header-nav--fixed");
    placeholder.style.display = "none";
    placeholder.style.height = "";
    isFixed = false;
  };

  const update = () => {
    const originTop = getOriginTop();

    if (window.scrollY >= originTop) {
      if (!isFixed) {
        fixHeader();
      } else {
        placeholder.style.height = `${headerNav.offsetHeight}px`;
      }
    } else if (isFixed) {
      unfixHeader();
    }
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);

  update();
}
