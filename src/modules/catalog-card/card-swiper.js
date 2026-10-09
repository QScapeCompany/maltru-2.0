import Swiper from "swiper";

export function cardSwiper() {
  const swiperEl = document.querySelector(".catalog-card-main__swiper");
  if (!swiperEl) return;

  const wrapper = swiperEl.querySelector(".swiper-wrapper");
  const mainSlide = wrapper?.querySelector(".catalog-card-main__swiper-item");
  const mainImg = mainSlide?.querySelector("img");
  const minis = document.querySelectorAll(".catalog-card-main__swiper-mini");
  if (!wrapper || !mainImg || !minis.length) return;

  const imageSources = Array.from(minis)
    .map((mini) => mini.querySelector("img")?.getAttribute("src"))
    .filter(Boolean);

  if (!imageSources.length) return;

  mainSlide.remove();

  imageSources.forEach((src, index) => {
    const slide = document.createElement("div");
    slide.className = "catalog-card-main__swiper-item swiper-slide";
    slide.dataset.index = index;

    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    slide.appendChild(img);
    wrapper.appendChild(slide);
  });

  const swiper = new Swiper(swiperEl, {
    direction: "horizontal",
    slidesPerView: "auto",
    spaceBetween: 0,
    centeredSlides: false,
    loop: false,
    speed: 500,
    on: {
      slideChange: function () {
        minis.forEach((m) =>
          m.classList.remove("catalog-card-main__swiper-mini-active"),
        );
        if (minis[this.activeIndex]) {
          minis[this.activeIndex].classList.add(
            "catalog-card-main__swiper-mini-active",
          );
        }
      },
    },
  });

  minis.forEach((mini, index) => {
    mini.addEventListener("click", () => {
      swiper.slideTo(index);
    });
  });
}
