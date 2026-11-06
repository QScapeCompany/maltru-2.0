import "gsap";
import phoneMask from "../reused-js/phone-mask.js";
import { openModalTown } from "../modules/header/open-modal-town.js";
import { openModalBuy } from "../modules/header/open-modal-buy.js";
import { openModalPolz } from "../modules/header/open-modal-polz.js";
import { openModalAuth } from "../modules/header-nav/open-modal-auth.js";
import { openModalUnAuth } from "../modules/header-nav/open-modal-unautn.js";
import { tabOpenCatalog } from "../modules/header-nav/catalog-tab.js";
import { openCatalog } from "../modules/header-nav/open-catalog.js";
import { openSearch } from "../modules/header-nav/open-search.js";
import { stickyHeaderNav } from "../modules/header-nav/sticky-header-nav.js";
import { mainBigBanner } from "../modules/main/swiper-main-qr.js";
import { mainWhatNeed } from "../modules/main-what-need/swiper-main-need.js";
import { openModalStocks } from "../modules/card/open-modal-stocks.js";
import { likeToggle } from "../modules/card/like-toggle.js";
import { basketCountCard } from "../modules/card/count-card.js";
import { mainProducts } from "../modules/main-products/swiper-main-products.js";
import { tabOpenPopular } from "../modules/main-popular/popular-tab.js";
import { swiperMainPopularAll } from "../modules/main-popular/swiper-main-popular-all.js";
import { swiperMainPopularSolod } from "../modules/main-popular/swiper-main-popular-solod.js";
import { swiperMainPopularHops } from "../modules/main-popular/swiper-main-popular-hops.js";
import { swiperMainPopularYeasts } from "../modules/main-popular/swiper-main-popular-yeasts.js";
import { swiperMainPopularEquipment } from "../modules/main-popular/swiper-main-popular-equipment.js";
import { swiperMainRecomend } from "../modules/main-recomend/swiper-main-recomend.js";
import { tabOpenRecipes } from "../modules/main-recipes/recipes-tab.js";
import { swiperMainRecipesHops } from "../modules/main-recipes/swiper-main-recipes-hops.js";
import { swiperMainRecipesSolod } from "../modules/main-recipes/swiper-main-recipes-solod.js";
import { swiperMainRecipesYeasts } from "../modules/main-recipes/swiper-main-recipes-yeasts.js";
import { swiperMainRecipesAll } from "../modules/main-recipes/swiper-main-recipes-all.js";
import { updateRange } from "../modules/catalog/update-range.js";
import { catalogSelect } from "../modules/catalog/catalog-select.js";
import { circleSwap } from "../modules/catalog/circle-swap.js";
import { filtersAccordion } from "../modules/catalog/modal-filters-accordion.js";
import { basketPromoShowArrow } from "../modules/basket/basket-promo-show-arrow.js";
import { basketPromoDelete } from "../modules/basket/basket-promo-delete.js";
import { circleSwapBasket } from "../modules/basket/circle-swap-basket.js";
import { modalBonusDeductOpen } from "../modules/modal-bonus-deduct/modal-bonus-deduct-open.js";
import { basketHoverBonus } from "../modules/basket/open-modal-bonus.js";
import { basketAccordion } from "../modules/basket/basket-accordion.js";
import { modalCleanBasketOpen } from "../modules/modal-clean-basket/modal-clean-basket-open.js";
import { cardSwiper } from "../modules/catalog-card/card-swiper.js";
import { descChangeText } from "../modules/catalog/desc-change-content.js";
import { modalCatalogCardMini } from "../modules/modal-catalog-card-mini/modal-catalog-card-mini.js";
import { initOrderPage } from "../modules/order-placement/init-order-page.js";
import { initScrollTop } from "../modules/common/scroll-top.js";
import dateMask from "../reused-js/phone-date.js";
import { passportDateValidation } from "../modules/modal-passport-recipient/passport-date-validation.js";
import { passportMask } from "../modules/modal-passport-recipient/passport-mask.js";
import { passportApplyButton } from "../modules/modal-passport-recipient/passport-apply-button.js";
import {
  bindPassportClearButton,
  renderPassportDisplay,
} from "../modules/order-placement/passport-display.js";
import { registrationFormValidation } from "../modules/modal-registration/registration-form-validation.js";
import { initCodeInputs } from "../modules/modal-registration/handle-key-up.js";
import { sendCodeAgain } from "../modules/modal-registration/send-code-again.js";
import {
  modalLoginEmailValidation,
  modalLoginFormValidation,
} from "../modules/modal-registration/login-form-validation.js";
import { handlePasswordVisible } from "../modules/modal-registration/handle-password-visible.js";
import { modalAuthOpen } from "../modules/modal-registration/modal-auth-open.js";
import { validateRegistration } from "../modules/registration/registration-validation.js";
import { modalPersonalDataOpen } from "../modules/modal-personal-data/modal-personal-data-open.js";
import { modalPersonalPhoneOpen } from "../modules/modal-personal-phone/modal-personal-phone-open.js";
import { modalPersonalEmailOpen } from "../modules/modal-personal-email/modal-personal-email-open.js";
import { modalPersonalMailingOpen } from "../modules/modal-personal-mailing/modal-personal-mailing-open.js";
import { initMailingCheckboxLogic } from "../modules/modal-personal-mailing/mailing-checkbox.js";
import { modalPersonalSecurityOpen } from "../modules/modal-personal-security/modal-personal-security-open.js";
import { modalConfirmSubscriptionOpen } from "../modules/modal-confirm-subscription/modal-confirm-subscription-open.js";
import { modalSuccessfulPasswordChangeOpen } from "../modules/modal-successful-password-change/modal-successful-password-change-open.js";
import { modalUnsubscribeMailingOpen } from "../modules/modal-unsubscribe-mailing/modal-unsubscribe-mailing-open.js";
import { personalAccountHistoryTabs } from "../modules/personal-account/history-accordion-accordion.js";
import { personalOrdersTab } from "../modules/personal-account/personal-orders-tab.js";
import { modalAddRecipientOpen } from "../modules/modal-add-recipient/modal-add-recipient-open.js";
import { tabAddRecipient } from "../modules/modal-add-recipient/add-recipinet-tab.js";
import { personalRecipientsTab } from "../modules/personal-account/personal-recipients-tab.js";
import { personalAccountTab } from "../modules/personal-account/personal-account-tab.js";
import { modalUpdateAddressOpen } from "../modules/modal-update-address/modal-update-address-open.js";
import { modalUpdateCarOpen } from "../modules/modal-update-car/modal-update-car-open.js";
import { modalPersonalAddCarOpen } from "../modules/modal-personal-add-car/modal-personal-add-car-open.js";
import { modalPersonalAddAddress } from "../modules/modal-personal-add-address/modal-personal-add-address.js";
import { modalLogoutOpen } from "../modules/modal-logout/modal-logout-open.js";
import { personalAddressFormValidation } from "../modules/modal-personal-add-address/personal-address-form-validation.js";
import { personalCarFormValidation } from "../modules/modal-personal-add-car/personal-car-form-validation.js";
import { tabsPayment } from "../modules/payment/payment-tabs.js";
import { deliveryAccordion } from "../modules/delivery/delivery-accordion.js";
import { mapInit } from "../modules/map/map-init.js";
document.addEventListener("DOMContentLoaded", function () {
  const isMainPage = document.body.classList.contains("main__body");
  const isCatalogPage = document.body.classList.contains("catalog__body");
  const isBasketPage = document.body.classList.contains("basket__body");
  const isPaymentPage = document.body.classList.contains("payment__body");
  const isDeliveryPage = document.body.classList.contains("delivery__body");
  const isWarehouseAddressesPage = document.body.classList.contains(
    "warehouse-addresses__body",
  );
  const isOrderPage = document.body.classList.contains("order-placement__body");
  const isPersonalAccountPage = document.body.classList.contains(
    "personal-account__body",
  );
  const isCatalogCardPage =
    document.body.classList.contains("catalog-card__body");

  openModalTown();
  openModalBuy();
  openModalPolz();
  openModalAuth();
  openModalUnAuth();
  openCatalog();
  openSearch();
  stickyHeaderNav();
  openModalStocks();
  likeToggle();
  basketCountCard();
  phoneMask();
  dateMask();
  passportDateValidation();
  passportMask();
  passportApplyButton();
  renderPassportDisplay();
  bindPassportClearButton();
  registrationFormValidation();
  initCodeInputs(
    document.querySelector(".modal-registration__form-code-items"),
  );
  sendCodeAgain();
  modalLoginFormValidation();
  modalLoginEmailValidation();
  handlePasswordVisible();
  modalAuthOpen();
  validateRegistration();

  const tabs = tabOpenCatalog();
  tabs.init();

  initScrollTop();

  const placemarksWarehouse = [
    {
      id: "warehouse-one",
      coordinatorsPoint: ["37.6551", "55.7840"],
      name: "Московская область",
      address: "129090, Россия, Москва, пр-т Мира, 30, стр. 1",
      schedule: "Пн–Пт 09:00-21:00, Сб–Вс 10:00–20:00",
      phone: "89000000000",
      email: "general@mail.ru",
      contactPerson: "Вася Пупкин",
    },
    {
      id: "warehouse-two",
      coordinatorsPoint: ["37.6930", "55.7765"],
      name: "Московская область",
      address: "129090, Россия, Москва, пр-т Мира, 30, стр. 1",
      schedule: "Пн–Пт 09:00-21:00, Сб–Вс 10:00–20:00",
      phone: "89000000000",
      email: "general@mail.ru",
      contactPerson: "Иван Пупкин",
    },
    {
      id: "warehouse-three",
      coordinatorsPoint: ["37.6284", "55.7313"],
      name: "Московская область",
      address: "115035, Россия, Москва, Садовническая ул., 21",
      schedule: "Пн–Пт 10:00-22:00, Сб–Вс 11:00–19:00",
      phone: "89000000000",
      email: "general@mail.ru",
      contactPerson: "Петя Пупкин",
    },
  ];

  const placemarksSdek = [
    {
      id: "sdek-1", // Уникальный ID салона
      coordinatorsPoint: ["37.6551", "55.7840"],
      address: "129090, Россия, Москва, пр-т Мира, 30, стр. 1",
      schedule: "Пн–Пт 09:00-21:00, Сб–Вс 10:00–20:00",
      delivery_time: "3-5 дней",
      name_delivery: "../assets/images/map/name-delivery-four.png",
      price: "150 рублей",
    },
    {
      id: "sdek-2", // Уникальный ID салона
      coordinatorsPoint: ["37.6930", "55.7765"],
      address: "109240, Россия, Москва, ул. Николоямская, 7",
      schedule: "Пн–Сб 10:00-21:00",
      delivery_time: "3-5 дней",
      name_delivery: "../assets/images/map/name-delivery-four.png",
      price: "150 рублей",
    },
    {
      id: "sdek-3", // Уникальный ID салона
      coordinatorsPoint: ["37.6284", "55.7313"],
      address: "115035, Россия, Москва, Садовническая ул., 21",
      schedule: "Пн–Пт 10:00-22:00, Сб–Вс 11:00–19:00",
      delivery_time: "3-5 дней",
      name_delivery: "../assets/images/map/name-delivery-four.png",
      price: "150 рублей",
    },
  ];

  const placemarksBoxberry = [
    {
      id: "boxberry-1", // Уникальный ID салона
      coordinatorsPoint: ["37.6012", "55.7431"],
      address: "107996, Россия, Москва, ул. Тверская, 12, стр. 2",
      schedule: "Пн–Пт 09:00-21:00, Сб–Вс 10:00–18:00",
      delivery_time: "2-4 дня",
      name_delivery: "../assets/images/map/name-delivery-two.png",
      price: "150 рублей",
    },
    {
      id: "boxberry-2", // Уникальный ID салона
      coordinatorsPoint: ["37.6187", "55.7512"],
      address: "107078, Россия, Москва, ул. Покровка, 25",
      schedule: "Пн–Вс 10:00-22:00",
      delivery_time: "2-4 дня",
      name_delivery: "../assets/images/map/name-delivery-two.png",
      price: "150 рублей",
    },
    {
      id: "boxberry-3", // Уникальный ID салона
      coordinatorsPoint: ["37.5893", "55.7669"],
      address: "123056, Россия, Москва, Большая Грузинская ул., 40",
      schedule: "Пн–Пт 10:00-20:00, Сб 10:00–16:00",
      delivery_time: "2-4 дня",
      name_delivery: "../assets/images/map/name-delivery-two.png",
      price: "150 рублей",
    },
  ];

  const placemarksBusiness = [
    {
      id: "business-1", // Уникальный ID салона
      coordinatorsPoint: ["37.5201", "55.6973"],
      address: "119034, Россия, Москва, Пречистенка ул., 18",
      schedule: "Пн–Вс 09:00-21:00",
      delivery_time: "5-7 дней",
      name_delivery: "../assets/images/map/name-delivery-three.png",
      price: "150 рублей",
    },
    {
      id: "business-2", // Уникальный ID салона
      coordinatorsPoint: ["37.5530", "55.7107"],
      address: "119071, Россия, Москва, Ленинский пр-т, 45",
      schedule: "Пн–Пт 10:00-20:00, Сб 10:00–15:00",
      delivery_time: "5-7 дней",
      name_delivery: "../assets/images/map/name-delivery-three.png",
      price: "150 рублей",
    },
    {
      id: "business-3", // Уникальный ID салона
      coordinatorsPoint: ["37.4874", "55.7035"],
      address: "119571, Россия, Москва, пр-т Вернадского, 86",
      schedule: "Пн–Вс 08:00-22:00",
      delivery_time: "5-7 дней",
      name_delivery: "../assets/images/map/name-delivery-three.png",
      price: "150 рублей",
    },
  ];

  const placemarksPreferredWarehouse = [
    {
      id: "preferred-1",
      name: "Московская область",
      address:
        "Грейнрус склад, Горки Ленинские 2ГИС: Московская область, рп. Горки Ленинские, квартал Пронино, вл. 1, стр. 1. Яндекс: Каширское шоссе, 30-й километр, вл. 1 стр. 1.",
      schedule: "Пн–Вс 09:00-21:00",
      products: "Доступно товаров 8 из 8",
    },
    {
      id: "preferred-2",
      name: "Московская область",
      address:
        "Грейнрус склад, Горки Ленинские 2ГИС: Московская область, рп. Горки Ленинские, квартал Пронино, вл. 1, стр. 1. Яндекс: Каширское шоссе, 30-й километр, вл. 1 стр. 1.",
      schedule: "Пн–Вс 09:00-21:00",
      products: "Доступно товаров 8 из 8",
    },
    {
      id: "preferred-3",
      name: "Московская область",
      address:
        "Грейнрус склад, Горки Ленинские 2ГИС: Московская область, рп. Горки Ленинские, квартал Пронино, вл. 1, стр. 1. Яндекс: Каширское шоссе, 30-й километр, вл. 1 стр. 1.",
      schedule: "Пн–Вс 09:00-21:00",
      products: "Доступно товаров 4 из 8",
    },
    {
      id: "preferred-4",
      name: "Московская область",
      address:
        "Грейнрус склад, Горки Ленинские 2ГИС: Московская область, рп. Горки Ленинские, квартал Пронино, вл. 1, стр. 1. Яндекс: Каширское шоссе, 30-й километр, вл. 1 стр. 1.",
      schedule: "Пн–Вс 09:00-21:00",
      products: "Доступно товаров 8 из 8",
    },
  ];

  const recipientsOrder = [
    {
      id: "recipient-1",
      entity: "physical",
      name: "Алексай Петров",
      phone: "+7 920 008-08-05",
      email: "general@gmail.com",
    },
    {
      id: "recipient-2",
      entity: "physical",
      name: "Мария Смирнова",
      phone: "+7 920 008-08-05",
      email: "general@gmail.com",
    },
    {
      id: "recipient-3",
      entity: "legal",
      name: "ООО «Пример»",
      representative: "Представитель: Алексей Петров",
      phone: "+7 920 008-08-05",
      email: "general@gmail.com",
    },
    {
      id: "recipient-4",
      entity: "physical",
      name: "Виктория Лисс",
      phone: "+7 920 008-08-05",
      email: "general@gmail.com",
    },
    {
      id: "recipient-5",
      entity: "physical",
      name: "Никита Никитов",
      phone: "+7 920 008-08-05",
      email: "general@gmail.com",
    },
    {
      id: "recipient-6",
      entity: "physical",
      name: "Марья Марев",
      phone: "+7 920 008-08-05",
      email: "general@gmail.com",
    },
    {
      id: "recipient-7",
      entity: "physical",
      name: "Самара Самарова",
      phone: "+7 920 008-08-05",
      email: "general@gmail.com",
    },
    {
      id: "recipient-8",
      entity: "physical",
      name: "Павел Палов",
      phone: "+7 920 008-08-05",
      email: "general@gmail.com",
    },
  ];

  const carsSaveOrder = [
    {
      id: "cars-1",
      nameBrand: "Kia Rio",
      stateNumber: "A123BC 77",
    },
    {
      id: "cars-2",
      nameBrand: "Škoda Octavia",
      stateNumber: "A123BC 77",
    },
    {
      id: "cars-3",
      nameBrand: "Kia Rio",
      stateNumber: "A123BC 77",
    },
    {
      id: "cars-4",
      nameBrand: "Škoda Octavia",
      stateNumber: "A123BC 77",
    },
    {
      id: "cars-5",
      nameBrand: "Kia Rio",
      stateNumber: "A123BC 77",
    },
    {
      id: "cars-6",
      nameBrand: "Škoda Octavia",
      stateNumber: "A123BC 77",
    },
    {
      id: "cars-7",
      nameBrand: "Kia Rio",
      stateNumber: "A123BC 77",
    },
  ];

  const addressSaveOrder = [
    {
      id: "address-1",
      address: "г. Москва ул. Лесная, д. 12, кв. 34",
      postalCode: "125047",
    },
    {
      id: "address-2",
      address: "г. Москва ул. Правды, д. 7, офис 12",
      postalCode: "125047",
    },
    {
      id: "address-3",
      address: "г. Москва ул. Лесная, д. 12, кв. 34",
      postalCode: "125047",
    },
    {
      id: "address-4",
      address: "г. Москва ул. Правды, д. 7, офис 12",
      postalCode: "125047",
    },
    {
      id: "address-5",
      address: "г. Москва ул. Лесная, д. 12, кв. 34",
      postalCode: "125047",
    },
    {
      id: "address-6",
      address: "г. Москва ул. Правды, д. 7, офис 12",
      postalCode: "125047",
    },
    {
      id: "address-7",
      address: "г. Москва ул. Лесная, д. 12, кв. 34",
      postalCode: "125047",
    },
  ];

  // Порядок совпадает с вкладками служб доставки в modal-self-pickup.html
  const placemarksByDeliveryTab = [
    placemarksBoxberry,
    placemarksSdek,
    placemarksBusiness,
  ];

  if (isMainPage) {
    mainBigBanner();
    mainWhatNeed();
    mainProducts();
    const tabs = tabOpenPopular();
    tabs.init();
    swiperMainPopularAll();
    swiperMainPopularSolod();
    swiperMainPopularHops();
    swiperMainPopularYeasts();
    swiperMainPopularEquipment();
    swiperMainRecomend();

    const tabsRecipes = tabOpenRecipes();
    tabsRecipes.init();

    swiperMainRecipesHops();
    swiperMainRecipesSolod();
    swiperMainRecipesYeasts();
    swiperMainRecipesAll();
  }

  if (isCatalogPage) {
    updateRange();
    catalogSelect();
    circleSwap();
    filtersAccordion();
  }

  if (isBasketPage) {
    basketPromoShowArrow();
    basketPromoDelete();
    circleSwapBasket();
    modalBonusDeductOpen();
    mainProducts();
    basketHoverBonus();
    basketAccordion();
    modalCleanBasketOpen();
  }

  if (isCatalogCardPage) {
    cardSwiper();
    descChangeText();
    mainProducts();
    swiperMainRecipesAll();
    modalCatalogCardMini();
  }

  if (isOrderPage) {
    initOrderPage({
      addressSaveOrder,
      carsSaveOrder,
      placemarksByDeliveryTab,
      placemarksPreferredWarehouse,
      recipientsOrder,
    });
  }

  if (isPersonalAccountPage) {
    const history = personalAccountHistoryTabs();
    history.init();
    modalPersonalDataOpen();
    modalPersonalPhoneOpen();
    modalPersonalEmailOpen();
    modalPersonalMailingOpen();
    initMailingCheckboxLogic();
    modalPersonalSecurityOpen();
    modalConfirmSubscriptionOpen();
    modalSuccessfulPasswordChangeOpen();
    modalUnsubscribeMailingOpen();
    circleSwap();

    const tabsPersonalAccount = personalAccountTab();
    tabsPersonalAccount.init();

    const tabsPersonalOrders = personalOrdersTab();
    tabsPersonalOrders.init();

    catalogSelect();

    modalAddRecipientOpen();
    const tabsRecipient = tabAddRecipient();
    tabsRecipient.init();

    const tabsPersonalRecipient = personalRecipientsTab();
    tabsPersonalRecipient.init();

    modalUpdateAddressOpen();
    modalUpdateCarOpen();
    modalPersonalAddCarOpen();
    modalPersonalAddAddress();
    modalLogoutOpen();
    personalAddressFormValidation();
    personalCarFormValidation();
  }

  if (isPaymentPage) {
    const tabPayment = tabsPayment();
    tabPayment.init();
  }

  if (isDeliveryPage) {
    deliveryAccordion();
  }

  if (isWarehouseAddressesPage) {
    setTimeout(() => {
      mapInit({
        placemarks: placemarksWarehouse,
        theme: "warehouse",
        container: "#warehouse-map",
      });
    }, 500);
  }
});
