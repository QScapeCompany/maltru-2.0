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
import { initWarehouseAddresses } from "../modules/warehouse-addresses/warehouse-addresses.js";
import { loyaltyProgramAccordion } from "../modules/loyalty-program/loyalty-program-accordion.js";
import { faqAccordion } from "../modules/faq/faq-accordion.js";
import { faqTab } from "../modules/faq/faq-tab.js";
import { swiperCompanyPartners } from "../modules/about-a-company/swiper-company-partners.js";
import { initDocumentsAccordion } from "../modules/documents/documents-accordion.js";
import { modalNegativeReactionOpen } from "../modules/modal-negative-reaction/modal-negative-reaction-open.js";
import { modalPositiveReactionOpen } from "../modules/modal-positive-reaction/modal-positive-reaction-open.js";

import { swiperSchoolBrewerDetails } from "../modules/school-brewer-main/swiper-school-brewer-details.js";
import { swiperSchoolBrewerNews } from "../modules/school-brewer-main/swiper-school-brewer-news.js";
import { modalSchoolBrewerSearch } from "../modules/modal-school-brewer-search/modal-school-brewer-search.js";
import { initModalMkCertificate } from "../modules/modal-mk/modal-mk-certificate.js";
import { initModalMkCost } from "../modules/modal-mk/modal-mk-cost.js";
import { modalMkSelect } from "../modules/modal-mk/modal-mk-select.js";
import { openModalShare } from "../modules/test-function/open-share-modal.js";
import { schoolBrewerArticlesCardAccordion } from "../modules/school-brewer-articles-card/school-brewer-articles-card-accordion.js";
import { swiperSchoolBrewerMk } from "../modules/school-brewer-mk/swiper-school-brewer-mk.js";
import { modalMkOpen } from "../modules/modal-mk/modal-mk-open.js";
import {
  modalNotificationRecordOpening
} from "../modules/modal-notification-record-opening/modal-notification-record-opening.js";

document.addEventListener("DOMContentLoaded", function () {
  const isMainPage = document.body.classList.contains("main__body");
  const isCatalogPage = document.body.classList.contains("catalog__body");
  const isBasketPage = document.body.classList.contains("basket__body");
  const isPaymentPage = document.body.classList.contains("payment__body");
  const isFAQPage = document.body.classList.contains("faq__body");
  const isSchoolBrewerMainPage = document.body.classList.contains(
    "school-brewer-main__body",
  );
  const isSchoolBrewerArticlesPage = document.body.classList.contains(
    "school-brewer-articles__body",
  );
  const isSchoolBrewerArticlesCardPage = document.body.classList.contains(
    "school-brewer-articles-card__body",
  );
  const isSchoolBrewerRecipesPage = document.body.classList.contains(
    "school-brewer-recipes__body",
  );
  const isSchoolBrewerRecipesDetailsPage = document.body.classList.contains(
    "school-brewer-recipes-details__body",
  );
  const isSchoolBrewerMkPage = document.body.classList.contains(
    "school-brewer-mk__body",
  );
  const isSchoolBrewerSearchPage = document.body.classList.contains(
    "school-brewer-search__body",
  );
  const isNewsPage = document.body.classList.contains("news__body");
  const isAfterTheSubscriptionPage = document.body.classList.contains(
    "after-the-subscription__body",
  );
  const isDocumentsPage = document.body.classList.contains("documents__body");
  const isAboutACompanyPage = document.body.classList.contains(
    "about-a-company__body",
  );
  const isLoyaltyProgramPage = document.body.classList.contains(
    "loyalty-program__body",
  );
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
      city: "Московская область",
      points: [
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
      ],
    },
    {
      city: "Санкт-Петербург",
      points: [
        {
          id: "warehouse-four",
          coordinatorsPoint: ["30.3158", "59.9398"],
          name: "Санкт-Петербург",
          address: "191186, Россия, Санкт-Петербург, Невский пр-т, 28",
          schedule: "Пн–Пт 09:00-21:00, Сб–Вс 10:00–20:00",
          phone: "89000000001",
          email: "spb-general@mail.ru",
          contactPerson: "Алексей Смирнов",
        },
        {
          id: "warehouse-five",
          coordinatorsPoint: ["30.3609", "59.9311"],
          name: "Санкт-Петербург",
          address: "191036, Россия, Санкт-Петербург, Лиговский пр-т, 30",
          schedule: "Пн–Пт 10:00-22:00, Сб–Вс 11:00–19:00",
          phone: "89000000002",
          email: "spb-general@mail.ru",
          contactPerson: "Мария Иванова",
        },
        {
          id: "warehouse-six",
          coordinatorsPoint: ["30.2541", "59.9430"],
          name: "Санкт-Петербург",
          address: "199034, Россия, Санкт-Петербург, Университетская наб., 7",
          schedule: "Пн–Пт 09:00-20:00, Сб 10:00–18:00",
          phone: "89000000003",
          email: "spb-general@mail.ru",
          contactPerson: "Дмитрий Козлов",
        },
        {
          id: "warehouse-seven",
          coordinatorsPoint: ["30.4326", "59.8676"],
          name: "Санкт-Петербург",
          address:
            "192029, Россия, Санкт-Петербург, пр-т Обуховской Обороны, 76",
          schedule: "Пн–Пт 09:00-21:00, Сб–Вс 10:00–20:00",
          phone: "89000000004",
          email: "spb-general@mail.ru",
          contactPerson: "Елена Морозова",
        },
      ],
    },
    {
      city: "Екатеринбург",
      points: [
        {
          id: "warehouse-eight",
          coordinatorsPoint: ["60.5975", "56.8389"],
          name: "Екатеринбург",
          address: "620014, Россия, Екатеринбург, ул. Малышева, 51",
          schedule: "Пн–Пт 09:00-21:00, Сб–Вс 10:00–20:00",
          phone: "89000000005",
          email: "ekb-general@mail.ru",
          contactPerson: "Сергей Волков",
        },
        {
          id: "warehouse-nine",
          coordinatorsPoint: ["60.6122", "56.8519"],
          name: "Екатеринбург",
          address: "620026, Россия, Екатеринбург, ул. Луначарского, 136",
          schedule: "Пн–Пт 10:00-22:00, Сб–Вс 11:00–19:00",
          phone: "89000000006",
          email: "ekb-general@mail.ru",
          contactPerson: "Ольга Кузнецова",
        },
      ],
    },
    {
      city: "Курск",
      points: [
        {
          id: "warehouse-ten",
          coordinatorsPoint: ["36.1911", "51.7304"],
          name: "Курск",
          address: "305000, Россия, Курск, ул. Ленина, 2",
          schedule: "Пн–Пт 09:00-20:00, Сб 10:00–18:00",
          phone: "89000000007",
          email: "kursk-general@mail.ru",
          contactPerson: "Андрей Попов",
        },
        {
          id: "warehouse-eleven",
          coordinatorsPoint: ["36.1785", "51.7425"],
          name: "Курск",
          address: "305004, Россия, Курск, ул. Радищева, 29",
          schedule: "Пн–Пт 10:00-21:00, Сб–Вс 10:00–19:00",
          phone: "89000000008",
          email: "kursk-general@mail.ru",
          contactPerson: "Наталья Соколова",
        },
      ],
    },
    {
      city: "Кинешма",
      points: [
        {
          id: "warehouse-twelve",
          coordinatorsPoint: ["42.1289", "57.4406"],
          name: "Кинешма",
          address:
            "155800, Россия, Ивановская область, Кинешма, ул. Ленина, 12",
          schedule: "Пн–Пт 09:00-19:00, Сб 10:00–16:00",
          phone: "89000000009",
          email: "kineshma-general@mail.ru",
          contactPerson: "Владимир Орлов",
        },
        {
          id: "warehouse-thirteen",
          coordinatorsPoint: ["42.1547", "57.4312"],
          name: "Кинешма",
          address:
            "155801, Россия, Ивановская область, Кинешма, ул. Рылеевская, 4",
          schedule: "Пн–Пт 10:00-20:00, Сб–Вс 10:00–18:00",
          phone: "89000000010",
          email: "kineshma-general@mail.ru",
          contactPerson: "Татьяна Белова",
        },
      ],
    },
    {
      city: "Новосибирск",
      points: [
        {
          id: "warehouse-fourteen",
          coordinatorsPoint: ["82.9204", "55.0302"],
          name: "Новосибирск",
          address: "630099, Россия, Новосибирск, Красный пр-т, 25",
          schedule: "Пн–Пт 09:00-21:00, Сб–Вс 10:00–20:00",
          phone: "89000000011",
          email: "nsk-general@mail.ru",
          contactPerson: "Максим Федоров",
        },
        {
          id: "warehouse-fifteen",
          coordinatorsPoint: ["82.8934", "55.0188"],
          name: "Новосибирск",
          address: "630007, Россия, Новосибирск, ул. Кирова, 113",
          schedule: "Пн–Пт 10:00-22:00, Сб–Вс 11:00–19:00",
          phone: "89000000012",
          email: "nsk-general@mail.ru",
          contactPerson: "Ирина Павлова",
        },
      ],
    },
    {
      city: "Красноярск",
      points: [
        {
          id: "warehouse-sixteen",
          coordinatorsPoint: ["92.8721", "56.0106"],
          name: "Красноярск",
          address: "660017, Россия, Красноярск, пр-т Мира, 53",
          schedule: "Пн–Пт 09:00-21:00, Сб–Вс 10:00–20:00",
          phone: "89000000013",
          email: "krasnoyarsk-general@mail.ru",
          contactPerson: "Артем Никитин",
        },
        {
          id: "warehouse-seventeen",
          coordinatorsPoint: ["92.9044", "56.0287"],
          name: "Красноярск",
          address: "660049, Россия, Красноярск, ул. Карла Маркса, 95",
          schedule: "Пн–Пт 10:00-21:00, Сб–Вс 10:00–19:00",
          phone: "89000000014",
          email: "krasnoyarsk-general@mail.ru",
          contactPerson: "Светлана Гусева",
        },
      ],
    },
    {
      city: "Липецк",
      points: [
        {
          id: "warehouse-eighteen",
          coordinatorsPoint: ["39.5704", "52.6088"],
          name: "Липецк",
          address: "398001, Россия, Липецк, ул. Зегеля, 1",
          schedule: "Пн–Пт 09:00-20:00, Сб 10:00–18:00",
          phone: "89000000015",
          email: "lipetsk-general@mail.ru",
          contactPerson: "Роман Захаров",
        },
        {
          id: "warehouse-nineteen",
          coordinatorsPoint: ["39.5996", "52.6175"],
          name: "Липецк",
          address: "398024, Россия, Липецк, ул. Гагарина, 108",
          schedule: "Пн–Пт 10:00-21:00, Сб–Вс 10:00–19:00",
          phone: "89000000016",
          email: "lipetsk-general@mail.ru",
          contactPerson: "Юлия Комарова",
        },
      ],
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
    initWarehouseAddresses(placemarksWarehouse);
  }

  if (isLoyaltyProgramPage) {
    loyaltyProgramAccordion();
  }

  if (isFAQPage) {
    faqAccordion();
    const tabPayment = faqTab();
    tabPayment.init();
  }

  if (isAboutACompanyPage) {
    mainWhatNeed();
    swiperCompanyPartners();
  }

  if (isDocumentsPage) {
    document
      .querySelectorAll(".documents__block")
      .forEach(initDocumentsAccordion);
  }

  if (isNewsPage) {
    catalogSelect();
  }

  if (isAfterTheSubscriptionPage) {
    modalNegativeReactionOpen();
    modalPositiveReactionOpen();
  }

  if (isSchoolBrewerMainPage) {
    swiperMainRecipesAll();
    swiperSchoolBrewerDetails();
    swiperSchoolBrewerNews();
    modalSchoolBrewerSearch();
  }

  if (isSchoolBrewerSearchPage) {
    modalSchoolBrewerSearch();
  }

  if (isSchoolBrewerRecipesPage) {
    updateRange();
    circleSwap();
    filtersAccordion();
    modalSchoolBrewerSearch();
  }

  if (isSchoolBrewerRecipesDetailsPage) {
    openModalShare();
    swiperMainRecomend();
    swiperMainRecipesAll();
  }

  if (isSchoolBrewerArticlesPage) {
    catalogSelect();
    filtersAccordion();
  }

  if (isSchoolBrewerArticlesCardPage) {
    schoolBrewerArticlesCardAccordion();
    swiperSchoolBrewerDetails();
    swiperMainRecomend();
  }

  if (isSchoolBrewerMkPage) {
    swiperSchoolBrewerMk();
    modalMkSelect();
    modalMkOpen();
  }

  initModalMkCertificate();
  initModalMkCost();
  modalNotificationRecordOpening();
});
