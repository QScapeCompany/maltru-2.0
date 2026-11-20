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
import {
  calculatorsBitternessSelect,
  modalMkSelect,
} from "../modules/modal-mk/modal-mk-select.js";
import { initBitternessHops } from "../modules/school-brewer-calculator-bitterness/school-brewer-calculator-bitterness-hops.js";
import { openModalShare } from "../modules/test-function/open-share-modal.js";

import { schoolBrewerArticlesCardAccordion } from "../modules/school-brewer-articles-card/school-brewer-articles-card-accordion.js";
import { initUsefulMaterialsCardTable } from "../modules/school-brewer-useful-materials-card/school-brewer-useful-materials-card-table.js";
import {
  initUsefulMaterialsCardFilter,
  initUsefulMaterialsCardSearch,
} from "../modules/school-brewer-useful-materials-card/school-brewer-useful-materials-card-search.js";
import { swiperSchoolBrewerMk } from "../modules/school-brewer-mk/swiper-school-brewer-mk.js";
import { modalMkOpen } from "../modules/modal-mk/modal-mk-open.js";
import { modalNotificationRecordOpening } from "../modules/modal-notification-record-opening/modal-notification-record-opening.js";
import { calculatorsBitternessAccordion } from "../modules/school-brewer-calculator-bitterness/calculators-bitterness-accordion.js";
import {
  initUsefulMaterialsHopsTable
} from "../modules/school-brewer-useful-materials-hops/school-brewer-useful-materials-hops-table.js";
import {
  initUsefulMaterialsHopsFilter,
  initUsefulMaterialsHopsSearch,
} from "../modules/school-brewer-useful-materials-hops/school-brewer-useful-materials-hops-search.js";
import {
  modalUsefulMaterialsHopsOpen
} from "../modules/modal-useful-materials-hops/modal-useful-materials-hops-open.js";
import { checkCookies } from "../modules/modal-cookies/modal-cookies.js";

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
  const isSchoolBrewerCalculatorsBitternessPage =
    document.body.classList.contains(
      "school-brewer-calculators-bitterness__body",
    );
  const isSchoolBrewerUsefulMaterialsCardPage =
    document.body.classList.contains(
      "school-brewer-useful-materials-card__body",
    );
  const isSchoolBrewerUsefulMaterialsHopsPage =
    document.body.classList.contains(
      "school-brewer-useful-materials-hops__body",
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
  checkCookies();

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

  const usefulMaterialHops = [
    // ================= АМЕРИКАНСКИЕ СОРТА =================
    {
      name: "Ahtanum",
      regions: "Американские",
      aAcids: "3,5 - 6,5 %",
      type: "Ароматный",
      aromaDescription: "Травяной, почти мятный вкус и аромат",
      aromaItems: [
        { aromaName: "цветочный" },
        { aromaName: "цитрус" },
        { aromaName: "земля" },
      ],
      analogues: "Cascade, Amarillo, Centennial, Willamette",
      application: "Лагер, IPA, Пэйл эль",
    },
    {
      name: "Amarillo",
      regions: "Американские",
      aAcids: "6,7 – 11,0 %",
      type: "Ароматный",
      aromaDescription:
        "Прекрасно сбалансированный и бархатистый вкус в сочетании с фруктово-цветочным ароматом",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "лимон" },
        { aromaName: "грейпфрут" },
      ],
      analogues: "Cascade, Centennial, Simcoe, Chinook, Summer",
      application:
        "Пэйл эль, IPA, Янтарный эль (Amber Ale), Портер, Пшеничное пиво",
    },
    {
      name: "Amallia",
      regions: "Американские",
      aAcids: "5,5 - 9 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "земля" },
        { aromaName: "апельсин" },
        { aromaName: "цитрус" },
      ],
      analogues: "Amarillo, Cascade, Centennial",
      application: "Темный эль, Коричневый эль",
    },
    {
      name: "Apollo",
      regions: "Американские",
      aAcids: "15 – 20,5 %",
      type: "Горький",
      aromaDescription:
        "Высокое содержание альфа-кислот, насыщенный аромат хмеля и смол",
      aromaItems: [
        { aromaName: "цитрус" },
        { aromaName: "травы" },
        { aromaName: "пряности" },
      ],
      analogues: "Magnum, Columbus, Nugget",
      application: "Американский Эль, IPA",
    },
    {
      name: "Belma",
      regions: "Американские",
      aAcids: "8,5 - 12,1 %",
      type: "Двойного назначения",
      aromaDescription:
        "Чистый фруктовый хмелевой; земляника, дыня, мягкие цитрусовые",
      aromaItems: [
        { aromaName: "цитрус" },
        { aromaName: "фрукты" },
        { aromaName: "ягоды" },
        { aromaName: "апельсин" },
      ],
      analogues: "Pacific Gem, Huell Melon",
      application:
        "Пэйл эль, IPA, Blond Ale, Пилснер, Hazy IPA, Пшеничное пиво, Портер",
    },
    {
      name: "Bravo",
      regions: "Американские",
      aAcids: "13,0 - 18,0 %",
      type: "Горький",
      aromaDescription: "Яркий аромат смол с сосновыми нотками",
      aromaItems: [{ aromaName: "фрукты" }, { aromaName: "цветы" }],
      analogues: "Columbus, Chinook, Nugget, Centennial",
      application:
        "Американский IPA, APA, Американский Стаут, Барливайн, Лагер",
    },
    {
      name: "Brewer’s Gold",
      regions: "Американские",
      aAcids: "8,0 - 11,0 %",
      type: "Горький",
      aromaDescription: "Пряный, черная смородина, лимонный аромат",
      aromaItems: [{ aromaName: "пряности" }, { aromaName: "фрукты" }],
      analogues: "Chinook, Galena, Northern Brewer",
      application:
        "Немецкий эль, бельгийский эль, английский эль, Пилснер, Ламбик",
    },
    {
      name: "Bullion",
      regions: "Американские",
      aAcids: "5,3 - 12,9 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "черная смородина" },
        { aromaName: "пряности" },
      ],
      analogues: "Brewer’s Gold, Columbus, Galena, Northern Brewer",
      application: "Портер, Стаут, Темный Эль",
    },
    {
      name: "Calypso",
      regions: "Американские",
      aAcids: "12,0 – 16,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Двухцелевой хмель богатый альфой кислотой с ароматами груши, яблок и земляного чая",
      aromaItems: [{ aromaName: "фрукты" }, { aromaName: "цитрус" }],
      analogues: "Cascade, Belma, Galena, Huell Melon",
      application:
        "Пэйл Эль, IPA, Барливайн, Золотые эли, Стаут, Портер, Биттер",
    },
    {
      name: "Canadian Redvine",
      regions: "Американские",
      aAcids: "5,0 - 6,0 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [{ aromaName: "ягоды" }, { aromaName: "цедра" }],
      analogues: "Newport, Magnum, Galena, Cascade",
      application: "Красный Эль, Портер",
    },
    {
      name: "Cascade",
      regions: "Американские",
      aAcids: "4,5 - 9,0 %",
      type: "Ароматный",
      aromaDescription:
        "Интенсивный цветочно-пряный аромат, придает пиву очень мягкую горечь даже в больших количествах",
      aromaItems: [
        { aromaName: "цитрус" },
        { aromaName: "цветы" },
        { aromaName: "пряности" },
      ],
      analogues: "Ahtanum, Amarillo, Centennial, Summit",
      application:
        "Американский Эль, Пэйл эль, IPA, Портер, Барливайн, Витбир, APA",
    },
    {
      name: "Cashmere",
      regions: "Американские",
      aAcids: "7,7 - 9,1 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [{ aromaName: "фрукты" }, { aromaName: "травы" }],
      analogues: "Cascade",
      application: "Кислое пиво (Sour), Бретт, Сейзон, IPA",
    },
    {
      name: "Centennial",
      regions: "Американские",
      aAcids: "7,0 - 12,0 %",
      type: "Двойного назначения",
      aromaDescription: "Цветочный аромат с деликатными цитрусовыми нотами",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "цитрус" }],
      analogues: "Cascade, Chinook, Columbus, Amarillo",
      application: "Пэйл Эль, IPA, Пшеничное пиво",
    },
    {
      name: "Chelan",
      regions: "Американские",
      aAcids: "12,0 - 15,0 %",
      type: "Горький",
      aromaDescription: "Приятные цитрусовые нотки",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "цитрус" }],
      analogues: "Galena, Nugget",
      application: "Американские эли",
    },
    {
      name: "Chinook",
      regions: "Американские",
      aAcids: "12,0 - 14,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Высокое содержание альфа-кислот с сильным привкусом грейпфрута",
      aromaItems: [
        { aromaName: "смола" },
        { aromaName: "сосна" },
        { aromaName: "пряности" },
        { aromaName: "грейпфрут" },
      ],
      analogues: "Columbus, Northern Brewer, Nugget, Galena",
      application: "APA, IPA, Стаут, Портер, Лагер, Зимние эли",
    },
    {
      name: "Citra",
      regions: "Американские",
      aAcids: "10,0 - 15,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Придает пиву интересный цитрусово-тропический характер",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "цитрус" },
        { aromaName: "тропические фрукты" },
      ],
      analogues:
        "Simcoe, Mosaic, Centennial, Cascade, Fuggle, Willamette, Golding",
      application: "APA, IPA, Двойной IPA, Пэйл Эль",
    },
    {
      name: "Cluster",
      regions: "Американские",
      aAcids: "5,5 - 9,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Прекрасно сбалансированная горечь с сильным фруктовым ароматом",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "фрукты" }],
      analogues: "Galena, Chinook, Eroica, Nugget",
      application: "Эли (аромат), Лагер (горечь), Стаут, Портер",
    },
    {
      name: "Columbia",
      regions: "Американские",
      aAcids: "5,0 - 9,5 %",
      type: "Ароматный",
      aromaDescription:
        "Горький хмель с очень острым, душистым, и чистым вкусовым ароматом",
      aromaItems: [{ aromaName: "фрукты" }, { aromaName: "цитрус" }],
      analogues: "Centennial, Chinook",
      application: "Янтарное, Эль, Пэйл Эль, Портер, Стаут",
    },
    {
      name: "Columbus (Tomahawk)",
      regions: "Американские",
      aAcids: "14,0 - 16,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Очень высокое содержание альфа-кислот; в основном, добавляется в сусловарочный котел; при добавлении на более позднем этапе придает пиву яркий аромат фруктового шербета",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "цветы" },
        { aromaName: "цитрус" },
      ],
      analogues: "Chinook, Galena, Millennium, Nugget, Centennial",
      application: "IPA, APA, Стаут, Барливайн, Лагер",
    },
    {
      name: "Comet",
      regions: "Американские",
      aAcids: "8,0 - 12,4 %",
      type: "Двойного назначения",
      aromaDescription:
        "Горький хмель с уникальным ароматом дикого американского, и замечательно пикантными грейпфрут, лимонными, и апельсиновыми нотами, Данный хмель - баланс между травянистым и цитрусовым вкусом",
      aromaItems: [{ aromaName: "цитрус" }, { aromaName: "травы" }],
      analogues: "Galena, Citra",
      application: "Эль, Лагер",
    },
    {
      name: "Crystal",
      regions: "Американские",
      aAcids: "2,1 - 6,0 %",
      type: "Ароматный",
      aromaDescription:
        "Ароматический сорт с деликатным вкусом с нотками мандарина",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "цитрус" },
        { aromaName: "травы" },
      ],
      analogues:
        "Hallertau, Liberty, Mount Hood, French Strisselpalt, German Hersbruker",
      application: "Лагер, Кельш, ESB, Пилснер, IPA, Пэйл Эль, Бельгийский эль",
    },
    {
      name: "Delta",
      regions: "Американские",
      aAcids: "5,5 – 7,0 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [{ aromaName: "пряности" }, { aromaName: "цитрус" }],
      analogues: "Fuggle, Willamette, Cascade",
      application: "APA, Американский IPA",
    },
    {
      name: "El Dorado",
      regions: "Американские",
      aAcids: "13,0 - 17,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Фруктовые ноты, определенно вкус тропические фруктов, а так же груша, вишня, арбузные леденцы и фрукты с косточкой,",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "тропические фрукты" },
      ],
      analogues: "Citra, Nelson Sauvin, Rakau",
      application:
        "IPA, Hazy IPA, Лагер, Блонд эль, APA, Крим-эль, Пшеничное пиво",
    },
    {
      name: "Eroica",
      regions: "Американские",
      aAcids: "7,3 - 14,9 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [{ aromaName: "фрукты" }],
      analogues: "Brewer’s Gold, Galena, Chinook, Cluster, Nugget",
      application:
        "Биттер, Pale Ale, Янтарный Эль, Портер, Стаут, ESB, Темный эль",
    },
    {
      name: "Fuggle US",
      regions: "Американские",
      aAcids: "4,0 - 5,5 %",
      type: "Ароматный",
      aromaDescription: "Мягкий, древесный, слегка фруктовый, приятный аромат",
      aromaItems: [{ aromaName: "древесный" }, { aromaName: "фрукты" }],
      analogues: "Willamette, Fuggle, Styrian Savinjski Golding, Tettnanger",
      application:
        "Английский светлый эль, Бельгийский IPA, Экстра Биттер, Коричневый эль, Красный эль",
    },
    {
      name: "Galena",
      regions: "Американские",
      aAcids: "11,5 - 15,5 %",
      type: "Горький",
      aromaDescription:
        "Высокое содержание альфа-кислот, придает пиву аромат черной смородины и сильный фруктовый характер",
      aromaItems: [{ aromaName: "фрукты" }, { aromaName: "травы" }],
      analogues: "Brewer’s Gold, Columbus, Nugget",
      application: "Английский Эль, Американский Эль, Стаут, Лагер",
    },
    {
      name: "Glacier",
      regions: "Американские",
      aAcids: "3,3 - 7,5 %",
      type: "Двойного назначения",
      aromaDescription:
        "Приятный аромат цитрусовых смешанный с сладкой грушей или абрикосом",
      aromaItems: [{ aromaName: "фрукты" }, { aromaName: "травы" }],
      analogues: "Fuggle, Styrian Savinjski Golding, Willamette",
      application:
        "Pale Ale, Экстра Специальный Биттер, Английский Pale Ale, Портер, Стаут",
    },
    {
      name: "Golding",
      regions: "Американские",
      aAcids: "4,0 - 6,0 %",
      type: "Ароматный",
      aromaDescription:
        "Мягкий, нежный, с тонкими цветочными тонами, Классический тип английского аромата,",
      aromaItems: [{ aromaName: "цветы" }],
      analogues:
        "Fuggle, Styrian Savinjski Golding, East Kent Golding, Willamette",
      application:
        "Английский Биттер, Английский эль, Бельгийский эль, Барливайн, ESB, Красный эль, Имперский стаут",
    },
    {
      name: "Hallertau",
      regions: "Американские",
      aAcids: "3,5 - 6,5 %",
      type: "Ароматный",
      aromaDescription:
        "Ароматический хмель с мягким, чистым, пряным, цветочным ароматом",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "травы" },
        { aromaName: "цветы" },
      ],
      analogues:
        "Liberty, Mount Hood, German Hallertau Mittelfrüh, German Traditon",
      application:
        "Лагер, Пилснер, Бок, Кёльш, Мюнхенский Хеллес, Бельгийский Эль",
    },
    {
      name: "Horizon",
      regions: "Американские",
      aAcids: "8,8 - 12,0 %",
      type: "Двойного назначения",
      aromaDescription: "Хороший аромат, дает пиво с очень чистым вкусом",
      aromaItems: [{ aromaName: "фрукты" }, { aromaName: "цитрус" }],
      analogues: "Magnum, Nugget",
      application:
        "Эль, Рождественский Эль, Индийский Пэйл Эль, Портер, Октоберфест, Лагер",
    },
    {
      name: "Lawton",
      regions: "Американские",
      aAcids: "3,5 - 4,0 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [{ aromaName: "древесный" }, { aromaName: "земля" }],
      analogues: "",
      application: "Ламбик, Бретт, Сауэр",
    },
    {
      name: "Legacy",
      regions: "Американские",
      aAcids: "7,8 - 10,2 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "ягоды" },
        { aromaName: "цветы" },
        { aromaName: "пряности" },
      ],
      analogues: "Cluster, Galena, Northern Brewer",
      application: "Эль, Лагер, Стаут, IPA",
    },
    {
      name: "Liberty",
      regions: "Американские",
      aAcids: "3,0 - 6,5 %",
      type: "Ароматный",
      aromaDescription: "Пикантный вкус и аромат с цитрусовыми нотами",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "лимон" },
        { aromaName: "цитрус" },
      ],
      analogues: "Hallertau, Mt Hood, German Traditon, Crystal",
      application:
        "Американский лагер, Немецкий лагер, Пилснер, Бок, Кельш, Пшеничное пиво",
    },
    {
      name: "Magnum US",
      regions: "Американские",
      aAcids: "10,0 - 16,0 %",
      type: "Горький",
      aromaDescription: "Горький хмель с пряным цитрусовым чистым ароматом",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "цитрус" }],
      analogues: "Columbus, Horizon, Nugget, German Magnum, Galena, Northdown",
      application: "Эль, Лагер, Стаут, Пэйл Эль, IPA",
    },
    {
      name: "Millennium",
      regions: "Американские",
      aAcids: "14,5 - 18,5 %",
      type: "Горький",
      aromaDescription:
        "Горький хмель с мягким травяным, цветочным, смолистым и немного пряным ароматом",
      aromaItems: [
        { aromaName: "карамель" },
        { aromaName: "табак" },
        { aromaName: "древесный" },
      ],
      analogues: "Columbus, Nugget, Summit",
      application: "Американский эль, Стаут, Барливайн",
    },
    {
      name: "Mosaic",
      regions: "Американские",
      aAcids: "10,4 - 14,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Уникальная и сложная смесь цветочных, тропических, фруктовых, и земляных ароматов",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "тропические фрукты" },
        { aromaName: "фрукты" },
        { aromaName: "земля" },
      ],
      analogues: "Simcoe, Nugget, Citra",
      application: "APA, IPA, Двойной IPA, Стаут",
    },
    {
      name: "Mt Hood",
      regions: "Американские",
      aAcids: "3,9 - 8,0 %",
      type: "Ароматный",
      aromaDescription:
        "Ароматический хмель: мягкий и несколько острый аромат, с легким грейпфрутом, лимонные ноты",
      aromaItems: [{ aromaName: "пряности" }, { aromaName: "карамель" }],
      analogues:
        "Liberty, Crystal, Hallertau, Hallertau Mittelfrüh, Hersbruker",
      application: "Лагер, Эль, Пшеничное пиво, Альтбир, Мюнхенский Хеллес",
    },
    {
      name: "Mt Rainier",
      regions: "Американские",
      aAcids: "5,0 - 9,4 %",
      type: "Двойного назначения",
      aromaDescription:
        "Hallertauer с высокой а-кислотой; аромат цитрусовых и лакричника",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "цитрус" },
        { aromaName: "лакрица" },
      ],
      analogues: "Fuggle, Hallertau",
      application: "Эль, Лагер, Портер",
    },
    {
      name: "Neo 1",
      regions: "Американские",
      aAcids: "7,0 - 9,0 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [{ aromaName: "цитрус" }],
      analogues: "Amalia, Amarillo, Cascade, Centennial",
      application: "Эль",
    },
    {
      name: "Newport",
      regions: "Американские",
      aAcids: "10,5 - 17,0 %",
      type: "Горький",
      aromaDescription:
        "Имеет землянисто-цитрусовый сплав с винными тонами, иногда бальзамическими",
      aromaItems: [{ aromaName: "смола" }],
      analogues: "Brewer’s Gold, Fuggle, Galena, Magnum, Nugget",
      application: "Эль, Стаут, Барливайн",
    },
    {
      name: "Northern Brewer US",
      regions: "Американские",
      aAcids: "7,0 - 10,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Горько - ароматический хмель с лимонным, хвойным и мятным ароматом",
      aromaItems: [
        { aromaName: "хвоя" },
        { aromaName: "мята" },
        { aromaName: "перец" },
        { aromaName: "древесный" },
      ],
      analogues: "Chinook, Galena, German Northern Brewer, Magnum, Perle",
      application:
        "Мюнхенский Хеллес, Немецкий лагер, Английский Пэйл эль, ESB, Кельш, Портер, Эль",
    },
    {
      name: "Nugget",
      regions: "Американские",
      aAcids: "9,0 - 16,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Высокое содержание альфа-кислот со смолистым ароматом Горький хмель с сильным травяным и пряный ароматом, с нотами груши и персика",
      aromaItems: [
        { aromaName: "ромашка" },
        { aromaName: "имбирь" },
        { aromaName: "сено" },
        { aromaName: "лимон" },
        { aromaName: "карамель" },
      ],
      analogues: "Columbus, Galena, Magnum",
      application: "Эль, Стаут, Барливайн, Сейзон, Biere de Garde, IPA",
    },
    {
      name: "Olympic",
      regions: "Американские",
      aAcids: "10,6 - 13,8 %",
      type: "Двойного назначения",
      aromaDescription:
        "Обладает мягким вкусом, достаточно выражен аромат специй и цитрусовых",
      aromaItems: [{ aromaName: "цитрус" }, { aromaName: "пряности" }],
      analogues: "Chinook, Galena, Brewer's Goold",
      application: "Стаут, Темный эль, Pale Ale",
    },
    {
      name: "Palisade",
      regions: "Американские",
      aAcids: "5,5 - 10,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Очень явно выраженный и приятный фруктовый, не цитрусовый, аромат с земляными оттенками,",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "травы" },
        { aromaName: "абрикос" },
      ],
      analogues: "Willamette, Glacier",
      application:
        "Американский IPA, Сейзон, Пшеничное пиво, Бретт, Английский лагер",
    },
    {
      name: "Perle US",
      regions: "Американские",
      aAcids: "4,0 - 9,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Горько - ароматический хмель с хмелевым и фруктовым ароматом",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "травы" },
        { aromaName: "цветы" },
      ],
      analogues: "Northern Brewer, German Perle, Cluster",
      application:
        "Пэйл Эль, Портер, Стаут, Лагер, Вайзен, Барливайн, Кельш, Пилснер, Пшеничное пиво",
    },
    {
      name: "Pekko",
      regions: "Американские",
      aAcids: "12,6 - 16,0 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "цитрус" },
        { aromaName: "цветы" },
        { aromaName: "фрукты" },
      ],
      analogues: "Saaz, Azacca",
      application: "Эли",
    },
    {
      name: "Saaz US",
      regions: "Американские",
      aAcids: "3,0 - 4,5 %",
      type: "Ароматный",
      aromaDescription:
        "Ароматический хмель с очень мягкими, пряными, и земляными нотами,",
      aromaItems: [{ aromaName: "пряности" }, { aromaName: "земля" }],
      analogues: "Sterling, Czech Saaz, Polish Lublin, Tettnanger, Sorachi Ace",
      application: "Пилснер, Лагер, Пшеничное пиво, Бельгийский Эль, Биттер",
    },
    {
      name: "Santiam",
      regions: "Американские",
      aAcids: "5,0 - 8,5 %",
      type: "Ароматный",
      aromaDescription:
        "Ароматический хмель с разнотравным, цветочным, благородным хмелевым ароматом",
      aromaItems: [
        { aromaName: "травы" },
        { aromaName: "цветы" },
        { aromaName: "фрукты" },
      ],
      analogues: "Citra, Spalt, Spalter Select, Tettnanger",
      application: "Лагер, Пилснер, Бельгийский триппель, Кельш, Бок, Хеллес",
    },
    {
      name: "Simcoe",
      regions: "Американские",
      aAcids: "10,0 - 16,0 %",
      type: "Двойного назначения",
      aromaDescription: "Смолистый и цитрусовый аромат",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "хвоя" },
        { aromaName: "земля" },
      ],
      analogues:
        "Magnum, Summit, Amarillo, Mosaic, Cascade, Centennial, Citra, Columbus",
      application: "Пэйл Эль, IPA, Двойной IPA, Лагер, Дикий эль, Красный эль",
    },
    {
      name: "Sonnet Golding",
      regions: "Американские",
      aAcids: "2,6 - 7,4 %",
      type: "Ароматный",
      aromaDescription: "Нежный цветочный аромат и вкус",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "лимон" },
        { aromaName: "цитрус" },
        { aromaName: "травы" },
        { aromaName: "земля" },
      ],
      analogues: "East Kent Golding, Hersbrucker, Crystal, Saaz",
      application: "Лагер, Бельгийский эль, Английский эль",
    },
    {
      name: "Star (USDA 21217)",
      regions: "Американские",
      aAcids: "3,2 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "древесный" },
        { aromaName: "травы" },
        { aromaName: "пряности" },
      ],
      analogues: "Southern Star, Outeniqua",
      application: "Бельгийское пиво, Богемский Пилснер",
    },
    {
      name: "Sterling",
      regions: "Американские",
      aAcids: "4,5 - 9,0 %",
      type: "Ароматный",
      aromaDescription:
        'Американский "ответ" сорту Saaz, легкий "земляной" аромат',
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "травы" },
        { aromaName: "цитрус" },
      ],
      analogues: "Saaz, Mount Hood",
      application: "Пилснер, Лагер, Эль, Пшеничное пиво, IPA",
    },
    {
      name: "Summit",
      regions: "Американские",
      aAcids: "13,5 - 18,0 %",
      type: "Горький",
      aromaDescription: "Цитрусовые ноты, мандарин, апельсин и грейпфрут,",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "травы" },
        { aromaName: "эвкалипт" },
        { aromaName: "овощи" },
        { aromaName: "цитрус" },
        { aromaName: "черная смородина" },
      ],
      analogues: "Columbus, Millennium, Simcoe, Warrior, Amarillo, Cascade",
      application: "IPA, Пэйл эль, Барливайн, Стаут",
    },
    {
      name: "Super Galena",
      regions: "Американские",
      aAcids: "13,0 – 16,0 %",
      type: "Горький",
      aromaDescription:
        "Применяется прежде всего для горечи, Чистый, острый, приятный, и цитрусовый",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "пряности" },
        { aromaName: "цитрус" },
      ],
      analogues: "Galena, Nugget, Cluster, Chinook",
      application: "Американский Эль, Стаут, Лагер",
    },
    {
      name: "Tahoma",
      regions: "Американские",
      aAcids: "7,0 - 8,2 %",
      type: "Ароматный",
      aromaDescription:
        "Имеет приятный аромат с тонкими цитрусовыми лимонными нотами",
      aromaItems: [
        { aromaName: "цитрус" },
        { aromaName: "древесный" },
        { aromaName: "пряности" },
      ],
      analogues: "Glacier",
      application: "Блонд Эль, Пшеничное пиво, Лагер",
    },
    {
      name: "Teamaker",
      regions: "Американские",
      aAcids: "0,6 – 1,8 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [{ aromaName: "пряности" }, { aromaName: "цветы" }],
      analogues: "Crystal",
      application: "Крим эль, Пэйл эль, Лагер, чай",
    },
    {
      name: "Tettnanger (US)",
      regions: "Американские",
      aAcids: "4,0 - 5,0 %",
      type: "Двойного назначения",
      aromaDescription: "Приятный цветочный букет, мягкий и немного пряный",
      aromaItems: [{ aromaName: "растения" }, { aromaName: "пряности" }],
      analogues: "Fuggle, Santiam, Spalter Select, Spalt, Saaz",
      application:
        "Биттер, Блонд эль, Красный эль, Пилснер, Лагер, Американский лагер",
    },
    {
      name: "Tillicum",
      regions: "Американские",
      aAcids: "13,5 - 15,5 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [{ aromaName: "фрукты" }, { aromaName: "цитрус" }],
      analogues: "Galena, Chelan",
      application: "Эль, Лагер",
    },
    {
      name: "Ultra",
      regions: "Американские",
      aAcids: "3,0 - 9,7 %",
      type: "Ароматный",
      aromaDescription:
        "Ароматический хмель с мягким, пряным, тонким, и немного фруктовым, земляным ароматом",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "пряности" }],
      analogues: "Crystal, Hallertau, Liberty, Mount Hood, Saaz, Tettnanger",
      application:
        "Октоберфест, Блонд эль, Пшеничное пиво, Лагер, Пилснер, Пэйл эль, Бок",
    },
    {
      name: "Vanguard",
      regions: "Американские",
      aAcids: "4,0 - 6,5 %",
      type: "Ароматный",
      aromaDescription:
        "Очень ароматный благородный аромат древесных пряностей",
      aromaItems: [
        { aromaName: "травы" },
        { aromaName: "древесный" },
        { aromaName: "кедр" },
      ],
      analogues: "Hallertau, Liberty, Mount Hood, German Hersbruker",
      application:
        "Пилснер, Лагер, Бок, Кельш, Пшеничное пиво, Бельгийский эль, Мюнхенский хеллес",
    },
    {
      name: "Warrior",
      regions: "Американские",
      aAcids: "14,5 - 18,0 %",
      type: "Горький",
      aromaDescription:
        "Горький сорт хмеля с американским характером цитрусовых грейпфрут",
      aromaItems: [
        { aromaName: "цитрус" },
        { aromaName: "пряности" },
        { aromaName: "смола" },
      ],
      analogues: "Columbus, Magnum, Nugget, Summit",
      application: "IPA, Пэйл Эль, Стаут, Барливайн, Американские эли",
    },
    {
      name: "Willamette",
      regions: "Американские",
      aAcids: "3,8 - 7,2 %",
      type: "Ароматный",
      aromaDescription: "С ароматом черной смородины и трав",
      aromaItems: [
        { aromaName: "древесный" },
        { aromaName: "смола" },
        { aromaName: "красные ягоды" },
        { aromaName: "карамель" },
        { aromaName: "цитрус" },
        { aromaName: "цветы" },
      ],
      analogues:
        "Fuggle, Glacier, Tettnanger, Styrian Golding, East Kent Golding",
      application:
        "Английский Эль, APA, Коричневый эль, Американский лагер, Портер, ESB, Эль",
    },
    {
      name: "Yakima Gold",
      regions: "Американские",
      aAcids: "7,0 - 10,5 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [{ aromaName: "цитрус" }],
      analogues: "Cluster",
      application: "Английский эль, Немецкий эль",
    },
    {
      name: "Zenith",
      regions: "Американские",
      aAcids: "9,0 - 11,0 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [{ aromaName: "цитрус" }],
      analogues: "Yeoman, Northern Brewer",
      application: "Пэйл Эль, Лагер, Стаут",
    },
    {
      name: "Zeus (или CTZ)",
      regions: "Американские",
      aAcids: "13,0 – 17,5 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "цитрус" },
        { aromaName: "пряности" },
        { aromaName: "травы" },
      ],
      analogues: "Columbus, Centennial, Chinook, Galena, Nugget, Millennium",
      application: "IPA, APA, Стаут, Барливайн, Лагер",
    },

    // ================= ЧЕШСКИЕ СОРТА =================
    {
      name: "Agnus",
      regions: "Чешские",
      aAcids: "9,0 - 14,0 %",
      type: "Двойного назначения",
      aromaDescription: "Цитрус, меньше пряности, фрукты и цветочность",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "травы" },
        { aromaName: "цитрус" },
      ],
      analogues: "Magnum, Nugget, Target, Columbus",
      application: "Чешский пилснер, Немецкий лагер, Пэйл эль",
    },
    {
      name: "Bohemie",
      regions: "Чешские",
      aAcids: "4,5 - 8,0 %",
      type: "Ароматный",
      aromaDescription:
        "Травяной, цветочный, фруктовый, менее выраженные цитрус и специи",
      aromaItems: [
        { aromaName: "травы" },
        { aromaName: "цветы" },
        { aromaName: "пряности" },
      ],
      analogues: "Yeoman, Amethyst",
      application: "Эль, Лагер",
    },
    {
      name: "Bor",
      regions: "Чешские",
      aAcids: "6,0 - 9,0 %",
      type: "Двойного назначения",
      aromaDescription: "Специи, цитрус, цветочный и фрукты",
      aromaItems: [{ aromaName: "пряности" }, { aromaName: "сосна" }],
      analogues: "Atlas, Southern Brewer, Vic Secret",
      application: "Немецкий пилснер, Пэйл эль, Пшеничное пиво",
    },
    {
      name: "Harmonie",
      regions: "Чешские",
      aAcids: "4,0 - 8,0 %",
      type: "Ароматный",
      aromaDescription: "Травяной, цветочный и фруктовый",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "хвоя" },
        { aromaName: "тропические фрукты" },
        { aromaName: "фрукты" },
        { aromaName: "цветы" },
      ],
      analogues: "Saaz Late, Sladek, Sybilla, Mandarina Bavaria, Huell Melon",
      application:
        "Чешский лагер, Богемский пилснер, Балтийский портер, Темное чешское пиво",
    },
    {
      name: "Kazbek",
      regions: "Чешские",
      aAcids: "5,0 - 8,0 %",
      type: "Ароматный",
      aromaDescription: "Цитрус",
      aromaItems: [{ aromaName: "цитрус" }, { aromaName: "пряности" }],
      analogues: "Czech Saaz, Sterling, Loral",
      application:
        "Лагер, Пэйл эль, Бельгийский эль, Пшеничное пиво, Сезонное пиво, Чешский IPA, Богемский пилснер",
    },
    {
      name: "Premiant",
      regions: "Чешские",
      aAcids: "7,0 - 10,0 %",
      type: "Двойного назначения",
      aromaDescription: "Фруктовый",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "цветы" },
        { aromaName: "пряности" },
      ],
      analogues: "Styrian Golding, Saaz, Sladek, Bobek",
      application:
        "Чешский пилснер, Чешский янтарный эль, Tmave пиво, Чешский светлый лагер",
    },
    {
      name: "Rubín",
      regions: "Чешские",
      aAcids: "9,0 - 14,0 %",
      type: "Двойного назначения",
      aromaDescription: "Травяной",
      aromaItems: [
        { aromaName: "травы" },
        { aromaName: "земля" },
        { aromaName: "ягоды" },
      ],
      analogues: "Agnus, Galena, Northern Brewer",
      application: "IPA, APA, Балтийский портер, Ржаной IPA",
    },
    {
      name: "Saaz Late",
      regions: "Чешские",
      aAcids: "3,0 - 6,5 %",
      type: "Ароматный",
      aromaDescription:
        "Специи, цитрус, немного фруктов и менее цветочный чем Saaz",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "пряности" },
        { aromaName: "земля" },
      ],
      analogues: "Saaz, Sterling, Lublin",
      application:
        "Пилснер, Премиум пилс, Премим лагер, Богемский специальный, Имперский пилснер",
    },
    {
      name: "Saaz (CZ)",
      regions: "Чешские",
      aAcids: "2,0 - 5,0 %",
      type: "Ароматный",
      aromaDescription: "Специи, цитрус, меньше цветочности и фруктов",
      aromaItems: [
        { aromaName: "земля" },
        { aromaName: "травы" },
        { aromaName: "цветы" },
      ],
      analogues: "Saaz (US), Lublin, Tettnanger, Sterling",
      application:
        "Чешский пилснер, Немецкий пилснер, Бельгийский витбир, Легкий лагер",
    },
    {
      name: "Sladek",
      regions: "Чешские",
      aAcids: "4,5 - 9,0 %",
      type: "Ароматный",
      aromaDescription: "Фрукты, цитрус, специи",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "пряности" },
        { aromaName: "фрукты" },
      ],
      analogues: "Saaz, Sterling, Lublin, Northern Brewer",
      application: "Пилснер, Лагер, IPA",
    },
    {
      name: "Vital",
      regions: "Чешские",
      aAcids: "12,0 - 16,0 %",
      type: "Двойного назначения",
      aromaDescription: "Фруктовый",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "фрукты" },
        { aromaName: "цитрус" },
      ],
      analogues: "Kazbek, Agnus, Harmonie",
      application: "Чешский IPA, Пэйл эль, Лагер, Богемский IPL",
    },

    // ================= АНГЛИЙСКИЕ СОРТА =================
    {
      name: "Admiral",
      regions: "Английские",
      aAcids: "13,0 - 16,2 %",
      type: "Горький",
      aromaDescription:
        "Высокое содержание альфа-кислот, хорошая альтернатива сорту Target, но придает пиву менее резкий вкус с приятной горчинкой",
      aromaItems: [
        { aromaName: "смола" },
        { aromaName: "апельсин" },
        { aromaName: "травы" },
      ],
      analogues: "Target, Challenger, Pilgrim, Northdown",
      application: "Английский IPA, Эль, Барливайн, Имперский биттер",
    },
    {
      name: "Beata",
      regions: "Английские",
      aAcids: "4,0 – 7,0 %",
      type: "Ароматный",
      aromaDescription: "Мед, абрикос, миндаль",
      aromaItems: [{ aromaName: "цветы" }],
      analogues: "Fuggle, Goldings, First Gold",
      application: "Биттер, Золотой эль, Коричневый эль, Английский мягкий эль",
    },
    {
      name: "Boadicea",
      regions: "Английские",
      aAcids: "7,5 - 10,0 %",
      type: "Двойного назначения",
      aromaDescription: "Легкие цветочные ноты с превосходной горечью",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "пряности" },
        { aromaName: "травы" },
      ],
      analogues:
        "Cascade, Chinook, Green Bullet, First Gold, Fuggle, Sovereign",
      application:
        "Английский биттер, ESB, Золотой эль, Майлд, Пилснер, Пэйл эль",
    },
    {
      name: "Bramling Cross",
      regions: "Английские",
      aAcids: "5,0 - 8,0 %",
      type: "Ароматный",
      aromaDescription:
        "Придает пиву характерный пикантный вкус и аромат с нотами черной смородины",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "травы" },
        { aromaName: "цитрус" },
        { aromaName: "черная смородина" },
        { aromaName: "лимон" },
        { aromaName: "пряности" },
      ],
      analogues: "East Kent Golding, Bullion, Northern Brewer, Galena",
      application:
        "Пэйл эль, Биттер, ESB, Шотландский эль, Пряный эль, Стаут, Лагер, Рождественский Эль",
    },
    {
      name: "Brewers Gold",
      regions: "Английские",
      aAcids: "7,1 - 11,3 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "смола" },
        { aromaName: "древесный" },
        { aromaName: "пряности" },
      ],
      analogues: "Northdown, Northern Brewer, Bullion, Cascade, Galena",
      application:
        "Английский биттер, ESB, Эль, APA, Имперский стаут, Барливайн",
    },
    {
      name: "Bullion",
      regions: "Английские",
      aAcids: "6,5 – 12,9 %",
      type: "Горький",
      aromaDescription:
        "Ноты черной смородины, пряностей и фруктов, Этот сорт культивируется уже очень давно и изначально использовался в качестве главного компонента в составе пива Guinness",
      aromaItems: [
        { aromaName: "смола" },
        { aromaName: "земля" },
        { aromaName: "черная смородина" },
      ],
      analogues: "Columbus, Northern Brewer, Brewer's Gold, Galena, Chinook",
      application:
        "Стаут, Доппельбок, Барливайн, Имперский стаут, Темный Эль, Биттер",
    },
    {
      name: "Cascade UK",
      regions: "Английские",
      aAcids: "5,3 - 6,8 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "цитрус" },
        { aromaName: "цветы" },
        { aromaName: "фрукты" },
      ],
      analogues: "Centennial, Columbus, Ahtanum",
      application: "APA, IPA, Пшеничное пиво, Янтарный эль",
    },
    {
      name: "Challenger",
      regions: "Английские",
      aAcids: "6,5 - 9,0 %",
      type: "Двойного назначения",
      aromaDescription:
        'При добавлении в котел, придает пиву полный и "округлый" вкус, который в последствии приобретает свежие фруктовые ноты',
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "кедр" },
        { aromaName: "зеленый чай" },
        { aromaName: "цветы" },
      ],
      analogues: "Northern Brewer, German Perle",
      application: "Английский Эль",
    },
    {
      name: "East Kent Golding (Golding)",
      regions: "Английские",
      aAcids: "4,0 - 6,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Традиционный ароматический сорт с мягким, почти сладким вкусом и деликатно-пряным ароматом",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "пряности" },
        { aromaName: "мед" },
        { aromaName: "земля" },
        { aromaName: "тимьян" },
      ],
      analogues: "Golding, Progress",
      application: "Английский Эль, Бельгийский Эль, Стаут, Портер, Лагер",
    },
    {
      name: "Endeavour",
      regions: "Английские",
      aAcids: "8,0 – 10,5 %",
      type: "Ароматный",
      aromaDescription:
        "Комплекс нот, черная смородина, логанова ягода и пряности лучше всего описывают его аромат с замечательным вкусом грейпфрута и лайма",
      aromaItems: [
        { aromaName: "черная смородина" },
        { aromaName: "пряности" },
        { aromaName: "цитрус" },
      ],
      analogues: "Northern Brewer",
      application: "",
    },
    {
      name: "First Gold",
      regions: "Английские",
      aAcids: "6,5 - 10,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Фруктовый, слегка пикантный вкус, с нотами апельсина/цитрусовых",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "мандарин" },
        { aromaName: "апельсин" },
        { aromaName: "магнолия" },
        { aromaName: "цветы" },
      ],
      analogues: "Crystal, East Kent Golding",
      application: "Эль",
    },
    {
      name: "Fuggle",
      regions: "Английские",
      aAcids: "3,5 - 6,5 %",
      type: "Ароматный",
      aromaDescription: "Деликатный мятно-травяной, слегка цветочный аромат",
      aromaItems: [
        { aromaName: "мята" },
        { aromaName: "цветы" },
        { aromaName: "травы" },
      ],
      analogues: "Fuggle, Willamette, Styrian Savinjski Golding",
      application:
        "Английский Эль, Экстро Специальный Биттер, Биттер, Лагер, Ламбик, Бельгийский Эль",
    },
    {
      name: "Northdown",
      regions: "Английские",
      aAcids: "7,0 - 10,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Хмель двойного предназначения, обладает ароматом, схожим с сортом Challenger, но более насыщенным вкусом",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "кедр" },
        { aromaName: "сосна" },
        { aromaName: "цветы" },
        { aromaName: "ягоды" },
      ],
      analogues: "Northern Brewer, Challenger",
      application: "Эль",
    },
    {
      name: "Northern Brewer",
      regions: "Английские",
      aAcids: "6,6 – 8,0 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "древесный" },
        { aromaName: "земля" },
        { aromaName: "фрукты" },
      ],
      analogues: "Hallertau, Australian Pride of Ringwood, Bullion",
      application: "Английский Эль",
    },
    {
      name: "Omega",
      regions: "Английские",
      aAcids: "9 - 10 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Phoenix",
      regions: "Английские",
      aAcids: "8,0 - 12,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Хорош для придания пиву горечи при добавлении в процессе варки, но дает в итоге очень слабый аромат",
      aromaItems: [
        { aromaName: "хвоя" },
        { aromaName: "шоколад" },
        { aromaName: "патока" },
        { aromaName: "пряности" },
      ],
      analogues: "Northdown, Challenger",
      application: "Эль",
    },
    {
      name: "Pilgrim",
      regions: "Английские",
      aAcids: "9,0 - 13,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Высокое содержание альфа-кислот, похож Target, но обладает более интенсивным ароматом",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "пряности" },
        { aromaName: "лимон" },
        { aromaName: "грейпфрут" },
        { aromaName: "груша" },
        { aromaName: "ягоды" },
      ],
      analogues: "Target, Challenger",
      application: "Английский Эль",
    },
    {
      name: "Pioneer",
      regions: "Английские",
      aAcids: "8,0 - 10,5 %",
      type: "Двойного назначения",
      aromaDescription:
        "Необычный, очень приятный аромат с нотами лимона и грейпфрута, пиво приобретает отчетливый вкус хмеля",
      aromaItems: [
        { aromaName: "лимон" },
        { aromaName: "цитрус" },
        { aromaName: "грейпфрут" },
        { aromaName: "травы" },
        { aromaName: "кедр" },
      ],
      analogues: "East Kent Golding",
      application: "Эль, Экстро Специальный Биттер",
    },
    {
      name: "Progress",
      regions: "Английские",
      aAcids: "6,0 - 7,5 %",
      type: "Ароматный",
      aromaDescription:
        "Чуть более сладкая альтернатива сорту Fuggles с более мягкой горечью",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "травы" },
        { aromaName: "цветы" },
        { aromaName: "мята" },
        { aromaName: "земля" },
        { aromaName: "мед" },
      ],
      analogues: "Fuggle, East Kent Golding",
      application: "Эль, Биттер, Экстро Специальный Биттер, Портер",
    },
    {
      name: "Sovereign",
      regions: "Английские",
      aAcids: "4,5 - 6,5 %",
      type: "Ароматный",
      aromaDescription:
        "Деликатный благородный ароматический хмель английского происхождения, обладает легким цветочно-цитрусовым ароматом",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "травы" },
        { aromaName: "мята" },
      ],
      analogues: "Fuggles, Goldings",
      application: "Пэйл Эль, Английский Эль",
    },
    {
      name: "Sussex",
      regions: "Английские",
      aAcids: "4,3 - 5,8 %",
      type: "Ароматный",
      aromaDescription: "Сильный и необычный тропический фруктовый аромат",
      aromaItems: [{ aromaName: "тропические фрукты" }],
      analogues: "Fuggles",
      application: "Эль",
    },
    {
      name: "Target",
      regions: "Английские",
      aAcids: "8,5 - 13,5 %",
      type: "Горький",
      aromaDescription:
        "Превосходное содержание альфа-кислот по очень привлекательной цене, слегка резковат для ароматичного сорта",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "шалфей" },
        { aromaName: "цитрус" },
        { aromaName: "пряности" },
      ],
      analogues: "Fuggle, Willamette",
      application: "Эль, Лагер",
    },
    {
      name: "Wye Viking",
      regions: "Английские",
      aAcids: "8 - 10 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "травы" },
        { aromaName: "пряности" },
      ],
      analogues: "",
      application: "Английские стили, Красный Эль, Лагер, Стаут",
    },
    {
      name: "WGV (Whitbread Golding Variety)",
      regions: "Английские",
      aAcids: "5,0 - 7,5 %",
      type: "Ароматный",
      aromaDescription:
        "Схожий с сортом Goldings, но более крепкий и с большим содержанием альфа-кислот",
      aromaItems: [
        { aromaName: "земля" },
        { aromaName: "травы" },
        { aromaName: "цветы" },
      ],
      analogues: "East Kent Golding, Progress",
      application: "Пэйл Эль, Английский Эль",
    },
    {
      name: "Yeoman",
      regions: "Английские",
      aAcids: "12 - 16 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [{ aromaName: "хмель" }, { aromaName: "цитрус" }],
      analogues: "Target",
      application: "Эль, Лагер, Индийский Пэйл Эль",
    },

    // ================= ФРАНЦУЗСКИЕ СОРТА =================
    {
      name: "French Aramis",
      regions: "Французские",
      aAcids: "7,9 - 8,3 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "травы" },
        { aromaName: "цитрус" },
      ],
      analogues: "Crystal, Mt Hood, French Strisselpalt, German Hersbruker",
      application: "Пилснер, Лагер, Пшеничное, Бельгийский Эль",
    },
    {
      name: "French Bouclier",
      regions: "Французские",
      aAcids: "7,9 – 8,5 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "цитрус" },
        { aromaName: "травы" },
        { aromaName: "пряности" },
      ],
      analogues: "German Tradition, German Spalter Select, German Tettnanger",
      application:
        "Пилснер, Лагер, Эль, Бельгийский Эль, Сезонное, Бир де Гард",
    },
    {
      name: "French Strisselpalt",
      regions: "Французские",
      aAcids: "1,8 - 2,5 %",
      type: "Ароматный",
      aromaDescription:
        "Деликатный ароматический сорт, используемый в производстве лагеров и светлых бочковых элей",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "травы" },
        { aromaName: "цветы" },
        { aromaName: "лимон" },
        { aromaName: "фрукты" },
      ],
      analogues: "Crystal, Mt Hood, German Hersbruker",
      application: "Пилснер, Лагер, Пшеничное, Бельгийский Эль",
    },
    {
      name: "French Triskel",
      regions: "Французские",
      aAcids: "8,0 - 9,0 %",
      type: "Ароматный",
      aromaDescription:
        "Аромат подобный Strisselspalt, от которого Triskel унаследовал цветочные ноты, но он немного более фруктовый",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "фрукты" },
        { aromaName: "цитрус" },
      ],
      analogues: "French Strisselpalt",
      application: "",
    },

    // ================= НЕМЕЦКИЕ СОРТА =================
    {
      name: "German Brewer’s Gold",
      regions: "Немецкие",
      aAcids: "5,0 - 9,0 %",
      type: "Горький",
      aromaDescription:
        "Высокое содержание смоляных кислот, придает пиву сбалансированную горечь и пикантный фруктовый характер",
      aromaItems: [
        { aromaName: "черная смородина" },
        { aromaName: "фрукты" },
        { aromaName: "пряности" },
      ],
      analogues: "Galena, Northern Brewer, Northdown",
      application: "Эль, Немецкий лагер",
    },
    {
      name: "German Hallertau Blanc",
      regions: "Немецкие",
      aAcids: "9,0 - 12,0 %",
      type: "Ароматный",
      aromaDescription:
        "Цветочно-фруктовый аромат, подобный маракуйе, грейпфруту, крыжовнику и ананасу",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "цветы" },
        { aromaName: "травы" },
      ],
      analogues: "",
      application: "",
    },
    {
      name: "German Hallertau Mittelfrüh",
      regions: "Немецкие",
      aAcids: "3,0 - 5,5 %",
      type: "Ароматный",
      aromaDescription: "Легкая горчинка с травяными и пряными нотами",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "цветы" },
        { aromaName: "цитрус" },
      ],
      analogues: "Liberty, Vanguard, German Traditon",
      application: "Лагер, Бок, Пилснер, Пшеничное",
    },
    {
      name: "German Hallertauer Nugget",
      regions: "Немецкие",
      aAcids: "9 – 13 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "травы" },
        { aromaName: "фрукты" },
        { aromaName: "пряности" },
      ],
      analogues: "Columbus, Galena, Magnum",
      application: "Эль, Стаут, Барливайн, Индийский Пэйл Эль",
    },
    {
      name: "German Herkules",
      regions: "Немецкие",
      aAcids: "12,0 - 17,0 %",
      type: "Горький",
      aromaDescription:
        "Высокое содержание альфа-кислот, сильный, пряный аромат",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "цветы" },
        { aromaName: "хвоя" },
        { aromaName: "лимон" },
        { aromaName: "черный перец" },
      ],
      analogues: "",
      application: "Немецкий Эль",
    },
    {
      name: "German Hersbruker",
      regions: "Немецкие",
      aAcids: "2,0 - 5,0 %",
      type: "Ароматный",
      aromaDescription:
        "Выведен в качестве альтернативы для Mittlefruh, обладает схожими качествами",
      aromaItems: [
        { aromaName: "травы" },
        { aromaName: "цветы" },
        { aromaName: "фрукты" },
      ],
      analogues: "Mt Hood, French Strisselpalt",
      application:
        "Лагер, Пилснер, Бок, Вайцен Бок, Пшеничное, Бельгийский Эль, Кёльш, Мюнхенский Хеллес",
    },
    {
      name: "German Huell Melon",
      regions: "Немецкие",
      aAcids: "6,9 - 7,5 %",
      type: "Ароматный",
      aromaDescription: "Имеет интенсивный фруктовый аромат",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "дыня" },
        { aromaName: "клубника" },
      ],
      analogues: "",
      application: "Эль",
    },
    {
      name: "German Magnum",
      regions: "Немецкие",
      aAcids: "11,0 - 16,0 %",
      type: "Горький",
      aromaDescription:
        "Его тонкий аромат, как правило, цветочный и фруктовый и вдалеке пряные ноты",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "фрукты" },
        { aromaName: "пряности" },
      ],
      analogues: "Columbus, Nugget",
      application: "Лагер, Пилснер, Стаут, Эль",
    },
    {
      name: "German Mandarina Bavaria",
      regions: "Немецкие",
      aAcids: "7,0 - 10,0 %",
      type: "Ароматный",
      aromaDescription:
        "Приятный фруктовый аромат, раскрывающий сильные мандариновые и цитрусовые ноты с чуть сладким окончанием",
      aromaItems: [{ aromaName: "мандарин" }, { aromaName: "цитрус" }],
      analogues: "",
      application: "Эль, Темное пиво, Специальное пиво",
    },
    {
      name: "German Merkur",
      regions: "Немецкие",
      aAcids: "12,0 - 15,0 %",
      type: "Горький",
      aromaDescription:
        "В аромате цветочные и пряные и фруктовые ноты, В послевкусии немного доминирует хмеле-пряная нота",
      aromaItems: [
        { aromaName: "земля" },
        { aromaName: "цветы" },
        { aromaName: "цитрус" },
      ],
      analogues: "Magnum, German Taurus, German Traditon",
      application: "Лагер, Эль",
    },
    {
      name: "German Northern Brewer",
      regions: "Немецкие",
      aAcids: "7,0 - 10,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Хмель двойного предназначения (придает одновременно и аромат, и горечь), обладает качествами, схожими с сортом Northdown, очень приятный аромат",
      aromaItems: [{ aromaName: "травы" }, { aromaName: "цветы" }],
      analogues:
        "Chinook, Columbus, Galena, Magnum, Northern Brewer, German Brewer’s Gold",
      application: "Биттер",
    },
    {
      name: "German Opal",
      regions: "Немецкие",
      aAcids: "5,0 - 8,0 %",
      type: "Ароматный",
      aromaDescription: "Пикантный, слегка цитрусовый аромат",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "цветы" },
        { aromaName: "травы" },
      ],
      analogues: "Tettnang, East Kent Golding, Styrian Savinjski Golding",
      application:
        "Немецкое Пшеничное, Эль, Хеллес, Легкий Европейский Лагер, Легкий Эль, Сезонное, Бельгийский Эль",
    },
    {
      name: "German Perle",
      regions: "Немецкие",
      aAcids: "6,0 - 10,0 %",
      type: "Ароматный",
      aromaDescription:
        "Умеренно интенсивный, хмелевой, фруктовый, немного пряный",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "фрукты" }],
      analogues: "Northern Brewer, Perle",
      application:
        "Пэйл Эль, Портер, Стаут, Лагер, Пилснер, Вайцен, Эль, Альтбир, Кёльш, Мюнхенский Хеллес",
    },
    {
      name: "German Polaris",
      regions: "Немецкие",
      aAcids: "18,0 - 23,0 %",
      type: "Ароматный",
      aromaDescription: "Эвкалипт, мята, и цитрусовые",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "мята" }],
      analogues: "",
      application: "Лагер, Эль, Пэйл Эль, Индийский Пэйл Эль",
    },
    {
      name: "German Saphir",
      regions: "Немецкие",
      aAcids: "2,0 - 4,5 %",
      type: "Ароматный",
      aromaDescription: "Очень тонкий аромат",
      aromaItems: [{ aromaName: "пряности" }, { aromaName: "фрукты" }],
      analogues: "Hallertau",
      application: "Пилснер, Немецкий Лагер, Бельгийский Эль",
    },
    {
      name: "German Select",
      regions: "Немецкие",
      aAcids: "3,0 - 6,5 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "фрукты" }],
      analogues: "Saaz, German Hersbruker, German Spalt, German Tettnang",
      application: "Лагер",
    },
    {
      name: "German Smaragd (Emerald)",
      regions: "Немецкие",
      aAcids: "4,0 - 6,0 %",
      type: "Ароматный",
      aromaDescription:
        "С отличным фруктовым ароматом, уравновешенный с цветочно-хмелевыми нотами, намеками лимона и апельсинового мармелада",
      aromaItems: [{ aromaName: "фрукты" }, { aromaName: "цветы" }],
      analogues: "",
      application: "Бельгийский Эль, Пилснер",
    },
    {
      name: "German Spalt",
      regions: "Немецкие",
      aAcids: "2,5 - 5,5 %",
      type: "Ароматный",
      aromaDescription:
        "Классический ароматический хмель, используемый в производстве лагеров",
      aromaItems: [
        { aromaName: "травы" },
        { aromaName: "пряности" },
        { aromaName: "цветы" },
        { aromaName: "фрукты" },
      ],
      analogues: "Saaz, Tettnang, German Spalter Select",
      application: "Лагер, Бок",
    },
    {
      name: "German Spalter Select",
      regions: "Немецкие",
      aAcids: "3,0 - 6,5 %",
      type: "Ароматный",
      aromaDescription:
        "В аромате доминируют хмеле-пряные ноты, но присутствуют также фруктовые и цветочные ноты",
      aromaItems: [{ aromaName: "земля" }, { aromaName: "цитрус" }],
      analogues: "Saaz, Tettnanger, German Spalt",
      application: "Лагер, Бок",
    },
    {
      name: "German Taurus",
      regions: "Немецкие",
      aAcids: "12,0 - 17,0 %",
      type: "Горький",
      aromaDescription:
        "Приятный равномерный аромат, в послевкусии выраженный хмеле-пряный вкус",
      aromaItems: [{ aromaName: "пряности" }],
      analogues: "Citra, Magnum, German Traditon",
      application: "Немецкий Эль",
    },
    {
      name: "German Tettnang",
      regions: "Немецкие",
      aAcids: "3,0 - 6,0 %",
      type: "Ароматный",
      aromaDescription:
        "Ароматический сорт, традиционно используемый европейскими пивоварами для производства лагеров а также светлых бочковых элей",
      aromaItems: [
        { aromaName: "земля" },
        { aromaName: "травы" },
        { aromaName: "цветы" },
      ],
      analogues: "Saaz, German Hersbruker, German Spalt, German Select",
      application: "Эль, Лагер",
    },
    {
      name: "German Traditon",
      regions: "Немецкие",
      aAcids: "5,0 - 7,0 %",
      type: "Ароматный",
      aromaDescription:
        "Традиционный ароматический сорт с мягким, почти сладким вкусом и деликатно-пряным ароматом",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "травы" }],
      analogues: "Liberty, German Hallertau Mittelfrüh",
      application: "Лагер, Пилснер, Бок, Пшеничное, Вайцен",
    },

    // ================= ПОЛЬСКИЕ СОРТА =================
    {
      name: "Polish Gotycki",
      regions: "Польские",
      aAcids: "3 - 5,5 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Polish Estera",
      regions: "Польские",
      aAcids: "3 - 4 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Polish Izabella",
      regions: "Польские",
      aAcids: "7 - 10 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Polish Iunga",
      regions: "Польские",
      aAcids: "11 – 14 %",
      type: "Горький",
      aromaDescription:
        "Хорошее качество горечи, как у German Magnum, но с хорошим ароматом",
      aromaItems: [
        { aromaName: "мед" },
        { aromaName: "ананас" },
        { aromaName: "цитрус" },
      ],
      analogues: "Target, Nugget, Galena",
      application: "Лагер, Эль",
    },
    {
      name: "Polish Krolewski",
      regions: "Польские",
      aAcids: "3 - 6,0 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Polish Limbus",
      regions: "Польские",
      aAcids: "3,0 - 5,5 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Polish Lomik",
      regions: "Польские",
      aAcids: "4,0 - 5,0 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [{ aromaName: "пряности" }, { aromaName: "травы" }],
      analogues: "Fuggle, Styrian Savinjski Golding",
      application: "Эль, Пшеничное",
    },
    {
      name: "Polish Lublin",
      regions: "Польские",
      aAcids: "3,0 - 4,5 %",
      type: "Ароматный",
      aromaDescription:
        "Выведен на основе сорта Saaz, глубокий, благородный вкус, больше цветочных и травяных, нежели смолистых нот",
      aromaItems: [{ aromaName: "пряности" }, { aromaName: "цветы" }],
      analogues: "Styrian Savinjski Golding, Czech Saaz",
      application: "Лагер, Эль",
    },
    {
      name: "Polish Magnat",
      regions: "Польские",
      aAcids: "13,3 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Polish Marynka",
      regions: "Польские",
      aAcids: "9,0 - 12,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Насыщенный, приятный букет цветочных, смолистых и травяных оттенков",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "травы" },
        { aromaName: "фрукты" },
      ],
      analogues:
        "Perle, Strieselspalt, Brewers Gold, Chinook, Vanguard, Ht, Hood, Crystal",
      application: "Пилснер, Лагер, Эль, Пшеничное, Биттер",
    },
    {
      name: "Polish Nadwislanski",
      regions: "Польские",
      aAcids: "3 - 4,5 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Polish Oktawia",
      regions: "Польские",
      aAcids: "7,0 – 9,0 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "зеленое яблоко" },
        { aromaName: "лайм" },
        { aromaName: "цитрус" },
      ],
      analogues: "",
      application: "Лагер, Эль, Индийский Пэйл Эль",
    },
    {
      name: "Polish Pulawski",
      regions: "Польские",
      aAcids: "8,2 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Polish Sybilla",
      regions: "Польские",
      aAcids: "6,5 - 8,0 %",
      type: "Ароматный",
      aromaDescription:
        "Аромат развивается от цветочного и цитрусового через смолистый и хвойный к фруктовому (земляника и вишня)",
      aromaItems: [],
      analogues: "",
      application: "Индийский Пэйл Эль, Пэйл Эль, Бельгийский Эль",
    },
    {
      name: "Polish Tomyski",
      regions: "Польские",
      aAcids: "2,5 - 4 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Polish Zbyszko",
      regions: "Польские",
      aAcids: "6 - 9 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Polish Zula",
      regions: "Польские",
      aAcids: "10,0 - 14,0 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },

    // ================= СЛОВЕНСКИЕ СОРТА =================
    {
      name: "Slovenian Styrian Atlas",
      regions: "Словенские",
      aAcids: "9,3 - 10,9 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [{ aromaName: "хмель" }],
      analogues: "",
      application: "",
    },
    {
      name: "Slovenian Aroma",
      regions: "Словенские",
      aAcids: "5,5 – 8,5 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [{ aromaName: "хмель" }],
      analogues: "",
      application: "",
    },
    {
      name: "Slovenian Styrian Aurora",
      regions: "Словенские",
      aAcids: "6,5 – 9,5 %",
      type: "Ароматный",
      aromaDescription:
        "Схожий с сортом Styrian Golding, но более легкий аромат и более высокое содержание альфа-кислот",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "хвоя" },
        { aromaName: "хмель" },
      ],
      analogues: "Styrian Bobek, Styrian Savinjski Golding",
      application: "",
    },
    {
      name: "Slovenian Styrian Bobek",
      regions: "Словенские",
      aAcids: "3,5 - 7,8 %",
      type: "Ароматный",
      aromaDescription: "Мягкий аромат и умеренная горечь",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "хвоя" },
        { aromaName: "хмель" },
      ],
      analogues: "",
      application: "",
    },
    {
      name: "Slovenian Styrian Celeia",
      regions: "Словенские",
      aAcids: "3,0 - 8,7 %",
      type: "Ароматный",
      aromaDescription:
        "Характерный аромат, нотки сосновой хвои/лимона/цитрусовых",
      aromaItems: [{ aromaName: "хмель" }],
      analogues: "Saaz, Styrian Bobek, Styrian Savinjski Golding",
      application: "",
    },
    {
      name: "Slovenian Extra Styrian Dana",
      regions: "Словенские",
      aAcids: "11 - 16 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [{ aromaName: "хмель" }],
      analogues: "",
      application: "",
    },
    {
      name: "Slovenian Styrian Savinjski Golding",
      regions: "Словенские",
      aAcids: "2,8 - 6,1 %",
      type: "Ароматный",
      aromaDescription: "Мягкий цветочно-цитрусовый характер",
      aromaItems: [{ aromaName: "хмель" }],
      analogues: "Fuggle, Fuggle, Styrian Bobek",
      application: "",
    },
    {
      name: "Slovenian Magnum",
      regions: "Словенские",
      aAcids: "11,0 – 15,5 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [{ aromaName: "хмель" }],
      analogues: "",
      application: "Лагер, Пилснер, Стаут, Эль",
    },
    {
      name: "Vojvodina",
      regions: "Словенские",
      aAcids: "6 - 10,5 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [{ aromaName: "хмель" }],
      analogues: "",
      application: "Эль, лагер",
    },

    // ================= КИТАЙСКИЕ СОРТА =================
    {
      name: "China Marco Polo",
      regions: "Китайские",
      aAcids: "12,6 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "China Tsingtao (Qingdao) Flower",
      regions: "Китайские",
      aAcids: "6 - 7 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "China SA-1",
      regions: "Китайские",
      aAcids: "3,5 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "China Qi Lin Feng Lu",
      regions: "Китайские",
      aAcids: "9 - 10 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "China Nuqqet",
      regions: "Китайские",
      aAcids: "12 - 14 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },

    // ================= ЮАР =================
    {
      name: "South Africa Outeniqua",
      regions: "Южно-Африканская Республика (ЮАР)",
      aAcids: "12,0 – 13,5 %",
      type: "Горький",
      aromaDescription: "Древесно-земляной аромат",
      aromaItems: [{ aromaName: "пряности" }],
      analogues: "Southern Brewer",
      application: "Лагер, Пэйл Эль, Пилснер, Крепкий Эль",
    },
    {
      name: "South Africa Southern Brewer",
      regions: "Южно-Африканская Республика (ЮАР)",
      aAcids: "9,0 – 10,5 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "Southern Promise",
      application: "",
    },
    {
      name: "South Africa Southern Dawn",
      regions: "Южно-Африканская Республика (ЮАР)",
      aAcids: "11 - 14,5 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "Индийский Пэйл Эль, Пэйл Эль, Лагер",
    },
    {
      name: "South Africa Southern Passion",
      regions: "Южно-Африканская Республика (ЮАР)",
      aAcids: "5,0 - 8,0 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "фрукты" },
        { aromaName: "маракуйя" },
        { aromaName: "пряности" },
      ],
      analogues: "",
      application: "",
    },
    {
      name: "South Africa Southern Promise",
      regions: "Южно-Африканская Республика (ЮАР)",
      aAcids: "9,5 – 11,5 %",
      type: "Двойного назначения",
      aromaDescription: "Древесно-земляной аромат",
      aromaItems: [{ aromaName: "пряности" }],
      analogues: "",
      application: "",
    },
    {
      name: "South Africa Southern Star",
      regions: "Южно-Африканская Республика (ЮАР)",
      aAcids: "12,0 – 14,0 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [{ aromaName: "пряности" }],
      analogues: "",
      application: "",
    },
    {
      name: "South Africa J17/63",
      regions: "Южно-Африканская Республика (ЮАР)",
      aAcids: "14,0 – 17,1 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "крыжовник" },
        { aromaName: "черная смородина" },
        { aromaName: "чили" },
      ],
      analogues: "",
      application: "",
    },

    // ================= ЯПОНИЯ =================
    {
      name: "Japan Sorachi Ace",
      regions: "Япония",
      aAcids: "12,0 - 16,0 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "лимон" },
        { aromaName: "цитрус" },
        { aromaName: "дуб" },
        { aromaName: "укроп" },
      ],
      analogues: "Fuggle, Progress, First Gold",
      application:
        "Индийский Пэйл Эль, Бельгийское Пшеничное, Пэйл Эль, Бельгийское Сезонное",
    },

    // ================= АВСТРАЛИЙСКИЕ СОРТА =================
    {
      name: "Australian Cascade",
      regions: "Австралийские",
      aAcids: "5 - 7 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [{ aromaName: "хмель" }],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Cluster",
      regions: "Австралийские",
      aAcids: "5,5 - 7,8 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "смола" },
        { aromaName: "травы" },
        { aromaName: "цветы" },
      ],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Ella",
      regions: "Австралийские",
      aAcids: "13,3 - 16,3 %",
      type: "Двойного назначения",
      aromaDescription: "Пряный, хмелевой и цветочный с оттенками аниса",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "пряности" },
        { aromaName: "бадьян" },
        { aromaName: "грейпфрут" },
        { aromaName: "тропические фрукты" },
      ],
      analogues: "",
      application: "Лагер, Пилснер",
    },
    {
      name: "Australian Galaxy",
      regions: "Австралийские",
      aAcids: "11 - 16 %",
      type: "Двойного назначения",
      aromaDescription: "Отличные цитрусовые, персик и маракуйи",
      aromaItems: [
        { aromaName: "маракуйя" },
        { aromaName: "персик" },
        { aromaName: "цитрус" },
      ],
      analogues: "Citra",
      application: "",
    },
    {
      name: "Australian Hallertau",
      regions: "Австралийские",
      aAcids: "4,9 - 6,3 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Helga",
      regions: "Австралийские",
      aAcids: "5,4 - 7,3 %",
      type: "Ароматный",
      aromaDescription:
        "Очень мягкий и приятный с тонкими цветочными и травяными тонами",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "травы" }],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Millennium",
      regions: "Австралийские",
      aAcids: "13,5 - 15,0 %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Pride of Ringwood",
      regions: "Австралийские",
      aAcids: "8,6 - 10,5 %",
      type: "Горький",
      aromaDescription:
        'Явно выраженный и приятный, отличный вкус "Австралии", часто описываемый как кедр, дуб или травяной',
      aromaItems: [{ aromaName: "смола" }, { aromaName: "фрукты" }],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Stella",
      regions: "Австралийские",
      aAcids: "14,0 - 16,0 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [{ aromaName: "смола" }, { aromaName: "травы" }],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Summer",
      regions: "Австралийские",
      aAcids: "5,6 - 6,4 %",
      type: "Двойного назначения",
      aromaDescription:
        "Уравновешенные цитрусовые, дыня и легкие абрикосовые тона",
      aromaItems: [{ aromaName: "абрикос" }, { aromaName: "дыня" }],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Super Pride",
      regions: "Австралийские",
      aAcids: "12,5 – 16,3 %",
      type: "Горький",
      aromaDescription: "Мягкие и приятные тонкие тоны смолы и фруктов",
      aromaItems: [{ aromaName: "смола" }, { aromaName: "фрукты" }],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Sylva",
      regions: "Австралийские",
      aAcids: "5,6 - 7,3 %",
      type: "Ароматный",
      aromaDescription: "Сложный и тонкий, цветочный и травяной характер",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "травы" },
        { aromaName: "древесина" },
      ],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Topaz",
      regions: "Австралийские",
      aAcids: "13,7 - 17,7 %",
      type: "Двойного назначения",
      aromaDescription:
        "Смолистые газонные тона с легкими тропическими ароматами",
      aromaItems: [{ aromaName: "тропические фрукты" }],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Vic Secret",
      regions: "Австралийские",
      aAcids: "14,0 - 17,0 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [{ aromaName: "фрукты" }, { aromaName: "хвоя" }],
      analogues: "",
      application: "",
    },
    {
      name: "Australian Willamette",
      regions: "Австралийские",
      aAcids: "5,0 - 7,2 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [
        { aromaName: "цветы" },
        { aromaName: "смола" },
        { aromaName: "пряности" },
      ],
      analogues: "",
      application: "",
    },

    // ================= НОВОЗЕЛАНДСКИЕ СОРТА =================
    {
      name: "New Zealand Cascade",
      regions: "Новозеландские",
      aAcids: "6,0 - 8,0 %",
      type: "Ароматный",
      aromaDescription:
        "Исключительный уровень цитруса, смещенный к характерам грейпфрута",
      aromaItems: [{ aromaName: "цитрус" }],
      analogues: "Cascade, Centennial",
      application: "Пэйл Эль",
    },
    {
      name: "New Zealand Hallertau Aroma",
      regions: "Новозеландские",
      aAcids: "6,5 - 8,5 %",
      type: "Двойного назначения",
      aromaDescription: "Цветочный с небольшим цитрусовым характером",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "лайм" }],
      analogues: "",
      application: "Лагер",
    },
    {
      name: "New Zealand Green Bullet",
      regions: "Новозеландские",
      aAcids: "11,0 - 14,0 %",
      type: "Горький",
      aromaDescription: "Свежесть сосны/лимона и превосходный аромат",
      aromaItems: [{ aromaName: "смола" }, { aromaName: "хмель" }],
      analogues: "Centennial",
      application: "Лагер, Сухой Стаут",
    },
    {
      name: "New Zealand Motueka",
      regions: "Новозеландские",
      aAcids: "6,5 - 7,5 %",
      type: "Ароматный",
      aromaDescription:
        "Ноты свежего лимона и лайма с второстепенными намеками тропических фруктов",
      aromaItems: [
        { aromaName: "лимон" },
        { aromaName: "лайм" },
        { aromaName: "тропические фрукты" },
      ],
      analogues: "Saaz, Sterling",
      application: "Пилснер, Эль",
    },
    {
      name: "New Zealand Nelson Sauvin",
      regions: "Новозеландские",
      aAcids: "12 - 13 %",
      type: "Двойного назначения",
      aromaDescription:
        "Уникальный аромат винограда Sauvignon Blanc, фруктовый характер",
      aromaItems: [
        { aromaName: "белое вино" },
        { aromaName: "крыжовник" },
        { aromaName: "виноград" },
      ],
      analogues: "",
      application: "Американский Пэйл Эль",
    },
    {
      name: "New Zealand Pacific Gem",
      regions: "Новозеландские",
      aAcids: "13 - 15 %",
      type: "Горький",
      aromaDescription:
        "Без каких либо особенностей, некоторые пивовары отмечают тонкую ежевику и цветочные или дубовые тона",
      aromaItems: [{ aromaName: "ягоды" }, { aromaName: "фрукты" }],
      analogues: "Galena, Cluster",
      application: "Лагер",
    },
    {
      name: "New Zealand Pacific Jade",
      regions: "Новозеландские",
      aAcids: "12,0 - 14,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Отчетливые травяные ароматы с оттенками свежих цитрусовых и черным перцем",
      aromaItems: [
        { aromaName: "травы" },
        { aromaName: "цитрус" },
        { aromaName: "черный перец" },
      ],
      analogues: "",
      application: "",
    },
    {
      name: "New Zealand Pacifica",
      regions: "Новозеландские",
      aAcids: "5 - 6 %",
      type: "Ароматный",
      aromaDescription: "Аромат апельсинового варенья",
      aromaItems: [{ aromaName: "цитрус" }, { aromaName: "цветы" }],
      analogues: "Hallertau, German Hersbrucker",
      application: "Немецкий Лагер, Светлый Эль",
    },
    {
      name: "New Zealand Rakau",
      regions: "Новозеландские",
      aAcids: "10,0 - 11,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Фруктовый тропический характер, в основном ароматы маракуй, манго, и персика",
      aromaItems: [{ aromaName: "абрикос" }, { aromaName: "хвоя" }],
      analogues: "Admiral, Amarillo, Summit",
      application: "Пэйл Эль, Экстро Специальный Биттер, Индийский Пэйл Эль",
    },
    {
      name: "New Zealand Riwaka",
      regions: "Новозеландские",
      aAcids: "4,5 - 6,5 %",
      type: "Ароматный",
      aromaDescription: "Сильный грейпфрут и цитрусовый характер",
      aromaItems: [{ aromaName: "грейпфрут" }, { aromaName: "цитрус" }],
      analogues: "Saaz, Sterling",
      application: "",
    },
    {
      name: "New Zealand Southern Cross",
      regions: "Новозеландские",
      aAcids: "11,0 - 14,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Тонкий баланс цитрусовых и пряностей, в том числе пьянящая смесь цедры лимона и хвои",
      aromaItems: [
        { aromaName: "лимон" },
        { aromaName: "хвоя" },
        { aromaName: "пряности" },
      ],
      analogues: "Northern Brewer, Chinook",
      application: "",
    },
    {
      name: "New Zealand Sticklebract",
      regions: "Новозеландские",
      aAcids: "13,0 - 14,2 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [{ aromaName: "хвоя" }, { aromaName: "цитрус" }],
      analogues: "German Northern Brewer",
      application: "Индийский Пэйл Эль, Пэйл Эль",
    },
    {
      name: "New Zealand Super Alpha (Dr Rudi)",
      regions: "Новозеландские",
      aAcids: "10,0 - 12,0 %",
      type: "Двойного назначения",
      aromaDescription: "Приятный смолистый аромат",
      aromaItems: [{ aromaName: "хвоя" }, { aromaName: "лимонник" }],
      analogues: "Green Bullet",
      application: "",
    },
    {
      name: "New Zealand Waimea",
      regions: "Новозеландские",
      aAcids: "16,0 - 19,0 %",
      type: "Двойного назначения",
      aromaDescription:
        "Уникальные ноты аромата и вкуса свежи выжатого цитруса",
      aromaItems: [
        { aromaName: "танжело" },
        { aromaName: "цитрус" },
        { aromaName: "хвоя" },
      ],
      analogues: "",
      application: "",
    },
    {
      name: "New Zealand Wakatu",
      regions: "Новозеландские",
      aAcids: "6,5 - 8,5 %",
      type: "Двойного назначения",
      aromaDescription: "Очень сдержанный цветочный характер",
      aromaItems: [{ aromaName: "цветы" }, { aromaName: "лайм" }],
      analogues: "",
      application: "",
    },

    // ================= УКРАИНСКИЕ СОРТА =================
    {
      name: "Альта",
      regions: "Украинские",
      aAcids: "13,1 (9,0-13,5) %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Видибор",
      regions: "Украинские",
      aAcids: "5,6 (5,0-6,2) %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Гайдамацкий",
      regions: "Украинские",
      aAcids: "5,8 (5,4-7,4) %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Житомирский 75",
      regions: "Украинские",
      aAcids: "7,0 (6,5-9,7) %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Заграва",
      regions: "Украинские",
      aAcids: "6,1 (1,5-4,0) %",
      type: "Ароматный",
      aromaDescription:
        "Ароматический, высокопродуктивный сорт хмеля с отличными показателями качества, имеет сложное гибридное происхождение.",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Злато Полесья",
      regions: "Украинские",
      aAcids: "4,8 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Змина",
      regions: "Украинские",
      aAcids: "9,5 (7,0-10,5) %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Клон 18",
      regions: "Украинские",
      aAcids: "3,1 (1,5-4,0) %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Ксанта",
      regions: "Украинские",
      aAcids: "9,0 (9,1-11,0) %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Кумир",
      regions: "Украинские",
      aAcids: "14,2 (10,0-14,8) %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Надия",
      regions: "Украинские",
      aAcids: "7,8 (7,0-9,0) %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Назарий",
      regions: "Украинские",
      aAcids: "8,9 (7,0-10,0) %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Национальный",
      regions: "Украинские",
      aAcids: "5,0 - 6,0 %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Оболонский",
      regions: "Украинские",
      aAcids: "9,0 (8,0-11,0) %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Оскар",
      regions: "Украинские",
      aAcids: "6,0 (5,2-6,8) %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Пивовар",
      regions: "Украинские",
      aAcids: "5,9 (6,3-9,5) %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Полиський",
      regions: "Украинские",
      aAcids: "8,0 (6,7-10,1) %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Полисянка",
      regions: "Украинские",
      aAcids: "6,8 (5,7-8,5) %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Проминь",
      regions: "Украинские",
      aAcids: "10,2 (7-12) %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Руслан",
      regions: "Украинские",
      aAcids: "8,6 %",
      type: "Двойного назначения",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Славянка",
      regions: "Украинские",
      aAcids: "4,3 (1,0-6,0) %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Хмелеслав",
      regions: "Украинские",
      aAcids: "6,2 (5,8-7,0) %",
      type: "Ароматный",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Чаклун",
      regions: "Украинские",
      aAcids: "9,3 (7,5-10,0) %",
      type: "Горький",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },

    // ================= РОССИЙСКИЕ СОРТА =================
    {
      name: "Брянский",
      regions: "Российские",
      aAcids: "3,2 – 4,2 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Дружный",
      regions: "Российские",
      aAcids: "6 – 7 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Крылацкий",
      regions: "Российские",
      aAcids: "6,9 - 7,7 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Михайловский",
      regions: "Российские",
      aAcids: "2,6 - 4,8 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Подвязный",
      regions: "Российские",
      aAcids: "5 - 8,7 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Сумерь",
      regions: "Российские",
      aAcids: "5,4 - 7,3 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Фаворит",
      regions: "Российские",
      aAcids: "4,4 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Факир",
      regions: "Российские",
      aAcids: "4,8 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Фараон",
      regions: "Российские",
      aAcids: "3,5 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Феодал",
      regions: "Российские",
      aAcids: "4,5 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Флагман",
      regions: "Российские",
      aAcids: "6,5 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Форвард",
      regions: "Российские",
      aAcids: "4,2 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Цивильский",
      regions: "Российские",
      aAcids: "3,5 – 4 %",
      type: "",
      aromaDescription: "",
      aromaItems: [],
      analogues: "",
      application: "",
    },
    {
      name: "Ранний Московский",
      regions: "Российские",
      aAcids: "3 - 3,5 %",
      type: "Ароматный",
      aromaDescription:
        "Аналог чешского хмеля Жатецкий. Хмель этого сорта отличается приятным хмелевым ароматом, низким содержанием когумулона и высоким содержанием ароматических составляющих (кариофиллена, фернезена).",
      aromaItems: [
        { aromaName: "пряности" },
        { aromaName: "земля" },
        { aromaName: "травы" },
      ],
      analogues: "",
      application: "",
    },
    {
      name: "Истринский",
      regions: "Российские",
      aAcids: "4 - 4,5 %",
      type: "Ароматный",
      aromaDescription:
        "Аромат шишек нежно-хмелевой. Истринский хмель стабилен при хранении, обладает хорошей сопротивляемостью к болезням и изысканным ароматом.",
      aromaItems: [{ aromaName: "хмель" }],
      analogues: "",
      application: "",
    },
    {
      name: "Серебрянка",
      regions: "Российские",
      aAcids: "3 - 4 %",
      type: "Ароматный",
      aromaDescription: "Легкий аромат духов,",
      aromaItems: [{ aromaName: "духи" }, { aromaName: "табак" }],
      analogues: "",
      application: "Сейзон",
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
    calculatorsBitternessSelect();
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

        calculatorsBitternessSelect();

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
        calculatorsBitternessSelect();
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
        calculatorsBitternessSelect();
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

  if (isSchoolBrewerCalculatorsBitternessPage) {
    calculatorsBitternessSelect();
    initBitternessHops();
    calculatorsBitternessAccordion();
  }

  if (isSchoolBrewerUsefulMaterialsCardPage) {
    calculatorsBitternessSelect();
    initUsefulMaterialsCardTable();
    initUsefulMaterialsCardSearch();
    initUsefulMaterialsCardFilter();
  }

  if (isSchoolBrewerUsefulMaterialsHopsPage) {
    calculatorsBitternessSelect();
    initUsefulMaterialsHopsTable();
    initUsefulMaterialsHopsSearch();
    initUsefulMaterialsHopsFilter();
    modalUsefulMaterialsHopsOpen(usefulMaterialHops);
  }

  initModalMkCertificate();
  initModalMkCost();
  modalNotificationRecordOpening();
});
