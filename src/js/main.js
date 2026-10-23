import gsap from "gsap";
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
import { choosePointCheckbox } from "../modules/order-placement/choose-point-checkbox.js";
import { tabOpenSelfPickup } from "../modules/modal-self-pickup/recipes-tab.js";
import { modalSelfPickupOpen } from "../modules/modal-self-pickup/modal-self-pickup-open.js";
import { dopAccordion } from "../modules/modal-self-pickup/dop-accordion.js";
import {
  attachMapTo,
  focusPlacemark,
  mapInit,
  setPlacemarks,
} from "../modules/map/map-init.js";
import {
  clearSelectedPvz,
  getActivePvzIndex,
  getSelectedPvz,
  loadSelectedPvz,
  renderPvzResults,
  selectPvzPoint,
  tabOpenPvz,
} from "../modules/modal-self-pickup/pvz-tab.js";
import { modalChoosePvzOpen } from "../modules/modal-choose-pvz/modal-choose-pvz-open.js";
import { tabOpenSelf } from "../modules/order-placement/self-tab.js";
import {
  clearSelfPickupSelect,
  fillChoosePvz,
  fillSelfPickupSelect,
  getSelectedWarehouse,
  loadSelfPickupState,
  readWarehouse,
  selectWarehouse,
} from "../modules/order-placement/self-pickup-select.js";
import { otherPeopleAccordion } from "../modules/modal-self-pickup/other-people-accordion.js";
import { modalAddRecipientOpen } from "../modules/modal-add-recipient/modal-add-recipient-open.js";
import { tabAddRecipient } from "../modules/modal-add-recipient/add-recipinet-tab.js";

document.addEventListener("DOMContentLoaded", function () {
  const isMainPage = document.body.classList.contains("main__body");
  const isCatalogPage = document.body.classList.contains("catalog__body");
  const isBasketPage = document.body.classList.contains("basket__body");
  const isOrderPage = document.body.classList.contains("order-placement__body");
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

  const tabs = tabOpenCatalog();
  tabs.init();

  function initScrollTop() {
    const btn = document.querySelector(".scroll-top");
    if (!btn) return;

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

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

  // Порядок совпадает с вкладками служб доставки в modal-self-pickup.html
  const placemarksByDeliveryTab = [
    placemarksBoxberry,
    placemarksSdek,
    placemarksBusiness,
  ];

  const modalTownsPlacemarks = {
    russia: {
      A: {
        Архангельск: {
          coordinationPoint: ["37.585224", "65.672849"],
          genitiveName: "Архангельске",
        },
      },
      Б: {
        Брянск: {
          coordinationPoint: ["34.3634", "53.2436"],
          genitiveName: "Брянске",
        },
      },
      В: {
        Владивосток: {
          coordinationPoint: ["131.8855", "43.1155"],
          genitiveName: "Владивостоке",
        },
        Владикавказ: {
          coordinationPoint: ["44.6819", "43.0206"],
          genitiveName: "Владикавказе",
        },
        Владимир: {
          coordinationPoint: ["40.4070", "56.1290"],
          genitiveName: "Владимире",
        },
        Вологда: {
          coordinationPoint: ["39.8978", "59.2181"],
          genitiveName: "Вологде",
        },
        Воронеж: {
          coordinationPoint: ["39.2003", "51.6608"],
          genitiveName: "Воронеже",
        },
      },
      Е: {
        Екатеринбург: {
          coordinationPoint: ["60.6057", "56.8389"],
          genitiveName: "Екатеринбурге",
        },
      },
      И: {
        Иваново: {
          coordinationPoint: ["40.9728", "56.9994"],
          genitiveName: "Иванове",
        },
        Ижевск: {
          coordinationPoint: ["53.2045", "56.8527"],
          genitiveName: "Ижевске",
        },
        Иркутск: {
          coordinationPoint: ["104.3050", "52.2869"],
          genitiveName: "Иркутске",
        },
      },
      М: {
        Махачкала: {
          coordinationPoint: ["47.5047", "42.9831"],
          genitiveName: "Махачкале",
        },
        Москва: {
          coordinationPoint: ["37.619088", "55.751669"],
          genitiveName: "Москве",
        },
      },
      Н: {
        "Нижний Новгород": {
          coordinationPoint: ["43.9361", "56.2965"],
          genitiveName: "Н. Новгороде",
        },
        Нальчик: {
          coordinationPoint: ["43.6070", "43.4846"],
          genitiveName: "Нальчике",
        },
      },
      О: {
        Оренбург: {
          coordinationPoint: ["55.0969", "51.7682"],
          genitiveName: "Оренбурге",
        },
      },
      П: {
        Пенза: {
          coordinationPoint: ["45.0046", "53.2007"],
          genitiveName: "Пензе",
        },
        Пермь: {
          coordinationPoint: ["56.2502", "58.0105"],
          genitiveName: "Перми",
        },
        "Петропавловск-Камчатский": {
          coordinationPoint: ["158.6559", "53.0370"],
          genitiveName: "Петропавловске-Камчатском",
        },
      },
      Р: {
        "Ростов-на-Дону": {
          coordinationPoint: ["39.7015", "47.2357"],
          genitiveName: "Ростове-на-Дону",
        },
        Рязань: {
          coordinationPoint: ["39.7364", "54.6292"],
          genitiveName: "Рязани",
        },
      },
      С: {
        Самара: {
          coordinationPoint: ["50.1008", "53.1959"],
          genitiveName: "Самаре",
        },
        "Санкт-Петербург": {
          coordinationPoint: ["30.3351", "59.9343"],
          genitiveName: "Санкт-Петербурге",
        },
        Саратов: {
          coordinationPoint: ["46.0343", "51.5336"],
          genitiveName: "Саратове",
        },
        Смоленск: {
          coordinationPoint: ["32.0453", "54.7826"],
          genitiveName: "Смоленске",
        },
        Ставрополь: {
          coordinationPoint: ["41.9734", "45.0428"],
          genitiveName: "Ставрополе",
        },
      },
      Т: {
        Томск: {
          coordinationPoint: ["84.9476", "56.4846"],
          genitiveName: "Томске",
        },
        Тула: {
          coordinationPoint: ["37.6178", "54.1930"],
          genitiveName: "Туле",
        },
      },
      Х: {
        Хабаровск: {
          coordinationPoint: ["135.0719", "48.4802"],
          genitiveName: "Хабаровске",
        },
      },
      Ч: {
        Чебоксары: {
          coordinationPoint: ["47.2519", "56.1322"],
          genitiveName: "Чебоксарах",
        },
        Челябинск: {
          coordinationPoint: ["61.4368", "55.1644"],
          genitiveName: "Челябинске",
        },
      },
    },
    belarus: {
      М: {
        Минск: {
          coordinationPoint: ["27.5590", "53.9006"],
          genitiveName: "Минске",
        },
      },
    },
  };

  initScrollTop();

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
    choosePointCheckbox();
    const tabsRecipes = tabOpenSelfPickup();
    tabsRecipes.init();
    const selfRoot = document.querySelector(".modal-self-pickup");
    const chooseRoot = document.querySelector(".modal-choose-pvz");
    const selfMapSlot = selfRoot.querySelector(".map__container");
    const chooseMapSlot = chooseRoot.querySelector(".map__container");

    otherPeopleAccordion();
    modalAddRecipientOpen();
    const recipientTabs = tabAddRecipient();
    recipientTabs.init();

    let pvzTabs = null;
    let chooseTabs = null;
    let pendingWarehouse = null;

    const selfPickupModal = modalSelfPickupOpen({
      showTab: tabsRecipes.showTab,
      onOpen: () => {
        attachMapTo(selfMapSlot);
        pvzTabs?.showTab(getActivePvzIndex(selfRoot));
      },
    });

    const chooseModal = modalChoosePvzOpen({
      onOpen: () => {
        attachMapTo(chooseMapSlot);
        chooseTabs?.showTab(getActivePvzIndex(chooseRoot));
      },
    });

    const bindContinueButton = (button, modal) => {
      const update = () => {
        button.classList.toggle("btn-border-disabled", !getSelectedPvz());
      };

      update();
      button.addEventListener("click", () => {
        if (!getSelectedPvz()) return;

        modal.close();
      });

      return update;
    };

    const updateSelfContinue = bindContinueButton(
      selfRoot.querySelector(".modal-self-pickup__right-footer-select"),
      selfPickupModal,
    );
    const updateChooseContinue = bindContinueButton(
      chooseRoot.querySelector(".modal-choose-pvz__continue"),
      chooseModal,
    );

    const updateContinueButtons = () => {
      updateSelfContinue();
      updateChooseContinue();
    };

    const showSelectedPvz = (selected, warehouse) => {
      if (selected.source === "choose") {
        fillChoosePvz(selected, warehouse);
      } else {
        fillSelfPickupSelect(selected);
      }
    };

    const choosePvz = (point) => {
      const source = chooseRoot.style.display === "flex" ? "choose" : "self";
      selectPvzPoint(point, null, source);
      showSelectedPvz(getSelectedPvz(), pendingWarehouse);
      updateContinueButtons();
    };

    chooseRoot
      .querySelector(".modal-choose-pvz__back")
      .addEventListener("click", (e) => {
        e.preventDefault();
        chooseModal.close();
        selfPickupModal.open();
      });

    document
      .querySelectorAll(".modal-self-pickup__choose")
      .forEach((button) => {
        button.addEventListener("click", (e) => {
          e.preventDefault();

          const item = button.closest(".modal-self-pickup__item");
          const body = button.closest(".modal-self-pickup__item-body");
          const warehouse = readWarehouse(item);
          const hasUnavailable = Boolean(
            body?.querySelector(".modal-self-pickup__unavailable"),
          );
          const pvzChecked = Boolean(
            body?.querySelector(
              '.modal-self-pickup__ways input[value="invoice"]:checked',
            ),
          );

          if (hasUnavailable && pvzChecked) {
            pendingWarehouse = warehouse;
            selfPickupModal.close();
            chooseModal.open();
            return;
          }

          clearSelectedPvz();
          selectWarehouse(warehouse, { basket: hasUnavailable });
          selfPickupModal.close();
          updateContinueButtons();
        });
      });

    document
      .querySelector(".order-placement__town-self-select-clean")
      .addEventListener("click", (e) => {
        e.preventDefault();
        clearSelectedPvz();
        clearSelfPickupSelect();
        pendingWarehouse = null;
        updateContinueButtons();
      });

    document
      .querySelectorAll(
        ".order-placement__town-self-select-pickup__basket-choose, .order-placement__town-self-select-pickup__pvz-change",
      )
      .forEach((button) => {
        button.addEventListener("click", (e) => {
          e.preventDefault();
          pendingWarehouse = getSelectedWarehouse();
          chooseModal.open();
        });
      });

    setTimeout(() => {
      mapInit({
        placemarks: placemarksByDeliveryTab[0],
        modalTownsPlacemarks: modalTownsPlacemarks,
        onPointSelect: choosePvz,
        isPointSelected: (point) => getSelectedPvz()?.point.id === point.id,
      });

      // ← инициализируем табы ПВЗ после того, как контент модалки точно в DOM
      const onCardClick = (point) => focusPlacemark(point.id);
      renderPvzResults(placemarksByDeliveryTab, {
        root: selfRoot,
        onCardClick,
      });
      renderPvzResults(placemarksByDeliveryTab, {
        root: chooseRoot,
        onCardClick,
      });

      dopAccordion();

      const onPvzTabChange = (index) =>
        setPlacemarks(placemarksByDeliveryTab[index]);
      pvzTabs = tabOpenPvz({ root: selfRoot, onChange: onPvzTabChange });
      pvzTabs.init();
      chooseTabs = tabOpenPvz({ root: chooseRoot, onChange: onPvzTabChange });
      chooseTabs.init();

      const saved = loadSelectedPvz();
      const savedState = loadSelfPickupState();
      if (saved) {
        selectPvzPoint(saved.point, saved);
        showSelectedPvz(getSelectedPvz(), savedState.warehouse);
        updateContinueButtons();
      } else if (savedState.warehouse) {
        selectWarehouse(savedState.warehouse, { basket: savedState.basket });
      }
    }, 100);
    const selfTabs = tabOpenSelf();
    selfTabs.init();
  }
});
