import Swiper from "swiper";
import { Navigation } from "swiper/modules";

export function swiperSchoolBrewerNews() {
  const controlEl = document.querySelector(".school-brewer-main__new");
  const allElement = document.querySelectorAll(".school-brewer-main__new-item");
  const prevBtn = document.querySelector(".school-brewer-main__new__prev-main");
  const nextBtn = document.querySelector(".school-brewer-main__new__next-main");

  if (!controlEl) {
    console.error("Элемент не найден");
    return null;
  }

  if (allElement.length <= 4) {
    prevBtn.style.display = "none";
    nextBtn.style.display = "none";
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
