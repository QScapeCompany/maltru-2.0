import Swiper from "swiper";
import { Pagination, Navigation } from "swiper/modules";

export function mainBigBanner() {
  const bullet = document.querySelector(
    ".main-big-banner-pagination",
  );
  const controlEl = document.querySelector(".main-big-banner__swiper");
  const allElement = document.querySelectorAll(".main-big-banner-item");
  const nextBtn = document.querySelector(".main-interesting__next-main");
  const prevBtn = document.querySelector(".main-interesting__prev-main");

  if (!controlEl) {
    console.error("Элемент не найден");
    return null;
  }

  if (allElement.length === 1) {
    nextBtn.style.display = "none";
    prevBtn.style.display = "none";
  }

  const swiper = new Swiper(controlEl, {
    modules: [Pagination, Navigation],
    direction: "horizontal",
    slidesPerView: 1,
    spaceBetween: 0,
    centeredSlides: false,
    loop: false,
    speed: 500,

    // Настройки видимости слайдов
    breakpoints: {
      320: {
        slidesPerView: 1,
        centeredSlides: false,
        spaceBetween: 19,
      },
      481: {
        slidesPerView: 1,
        centeredSlides: false,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 1,
        centeredSlides: false,
        spaceBetween: 20,
      },
      992: {
        slidesPerView: 1.09,
        centeredSlides: false,
        spaceBetween: 20,
      },
    },

    navigation: {
      nextEl: nextBtn,
      prevEl: prevBtn,
      disabledClass: "arrow-btn-disabled",
    },

    // Навигация (стрелки)
    pagination: {
      el: bullet,
      clickable: true,
    },
  });

  return swiper;
}
