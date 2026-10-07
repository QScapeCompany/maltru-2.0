import Swiper from "swiper";
import { Navigation } from "swiper/modules";

export function swiperMainRecipesAll() {
  const controlEl = document.querySelector(".main-recipes__swiper-all");
  const allElement = document.querySelectorAll(".main-recipes__item-all");
  const nextBtn = document.querySelector(".main-recipes-all__next-main");
  const prevBtn = document.querySelector(".main-recipes-all__prev-main");

  if (!controlEl) {
    console.error("Элемент не найден");
    return null;
  }

  if (allElement.length <= 4) {
    nextBtn.style.display = "none";
    prevBtn.style.display = "none";
  }

  const swiper = new Swiper(controlEl, {
    modules: [Navigation],
    direction: "horizontal",
    slidesPerView: "auto",
    spaceBetween: 20,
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
        slidesPerView: "auto",
        spaceBetween: 20,
        centeredSlides: false,
      },
    },

    navigation: {
      nextEl: nextBtn,
      prevEl: prevBtn,
      disabledClass: "arrow-btn-disabled",
    },
  });

  return swiper;
}
