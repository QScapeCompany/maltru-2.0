import { gsap } from "gsap";

const overlayControllers = new Map();

let scrollLockCount = 0;
let scrollPosition = 0;

function lockBodyScroll() {
  scrollLockCount += 1;
  if (scrollLockCount > 1) return;

  scrollPosition = window.scrollY;

  document.documentElement.classList.add("no-scroll");
  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollPosition}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
}

function unlockBodyScroll() {
  scrollLockCount = Math.max(0, scrollLockCount - 1);
  if (scrollLockCount > 0) return;

  document.documentElement.classList.remove("no-scroll");
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";

  window.scrollTo(0, scrollPosition);
}

function toArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (typeof value === "string") return [value];
  if (typeof value.length === "number") return Array.from(value);
  return [value];
}

function closeAllOverlays(exceptOverlay = null) {
  overlayControllers.forEach((controller, overlayElement) => {
    if (overlayElement === exceptOverlay) return;
    if (controller.isOpen()) controller.close();
  });
}

export function createOverlayController(config) {
  const {
    openButton,
    closeButton,
    overlayElement,
    openClass = "overlay--open",
    nameField = null,
    dataAttribute = null,
    onOpen = null,
    onClose = null,
    closeOnEscape = true,
    closeOnOverlayClick = true,
    preventBodyScroll = true,
    closeOthersOnOpen = true,
  } = config;

  if (!overlayElement) {
    console.error("createOverlayController: overlayElement не найден");
    return null;
  }

  let isOpen = false;
  let scrollLocked = false;

  const setScrollLock = (locked) => {
    if (locked === scrollLocked) return;
    scrollLocked = locked;

    if (locked) {
      lockBodyScroll();
    } else {
      unlockBodyScroll();
    }
  };

  const applyNameField = (value) => {
    if (!nameField) return;

    overlayElement.querySelectorAll(nameField).forEach((field) => {
      field.value = value ?? "";
      if (value && !field.placeholder) field.placeholder = value;
    });
  };

  gsap.set(overlayElement, { height: "0vh", overflow: "hidden" });

  function open(event) {
    const trigger = event?.currentTarget ?? null;
    const value =
      trigger && dataAttribute && trigger.hasAttribute(dataAttribute)
        ? trigger.getAttribute(dataAttribute)
        : null;

    if (closeOthersOnOpen) closeAllOverlays(overlayElement);

    gsap.killTweensOf(overlayElement);
    applyNameField(value);
    isOpen = true;
    overlayElement.classList.add(openClass);

    if (preventBodyScroll) setScrollLock(true);

    gsap.to(overlayElement, {
      height: "100dvh",
      duration: 0.3,
      ease: "power2.out",
      onStart: () => {
        if (onOpen) onOpen({ overlay: overlayElement, trigger });
      },
    });
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;

    applyNameField(null);

    gsap.killTweensOf(overlayElement);
    gsap.to(overlayElement, {
      height: "0vh",
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        overlayElement.classList.remove(openClass);
        if (preventBodyScroll) setScrollLock(false);
        if (onClose) onClose({ overlay: overlayElement });
      },
    });
  }

  function toggle(event) {
    if (isOpen) close();
    else open(event);
  }

  const controller = {
    open,
    close,
    toggle,
    isOpen: () => isOpen,
  };

  overlayControllers.set(overlayElement, controller);

  toArray(openButton).forEach((button) => {
    button?.addEventListener("click", open);
  });

  toArray(closeButton).forEach((button) => {
    button?.addEventListener("click", close);
  });

  if (closeOnOverlayClick) {
    overlayElement.addEventListener("click", (event) => {
      if (event.target === overlayElement) close();
    });
  }

  if (closeOnEscape) {
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen) close();
    });
  }

  return controller;
}

export function initOverlays(configs = []) {
  const controllers = {};

  configs.forEach((config) => {
    const controller = createOverlayController(config);
    if (!controller) return;

    controllers[config.name || config.overlayElement?.id || "overlay"] =
      controller;
  });

  return controllers;
}

export function closeAllModalWindows() {
  closeAllOverlays();
}

export function isAnyModalOpen() {
  return Array.from(overlayControllers.values()).some((controller) =>
    controller.isOpen(),
  );
}
