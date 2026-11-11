import Swiper from "swiper";
import { Navigation } from "swiper/modules";

export function swiperCompanyPartners() {
  const controlEl = document.querySelector(".about-a-company__partners-swiper");
  const allElement = document.querySelectorAll(
    ".about-a-company__partners__item",
  );
  const nextBtn = document.querySelector(".company-partners__next-main");
  const prevBtn = document.querySelector(".company-partners__prev-main");

  if (!controlEl) {
    console.error("Элемент не найден");
    return null;
  }

  if (allElement.length === 1) {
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
