import {
  attachMapTo,
  focusPlacemark,
  mapInit,
  setPlacemarks,
} from "../map/map-init.js";
import {
  clearSelectedPvz,
  getActivePvzIndex,
  getSelectedPvz,
  loadSelectedPvz,
  renderPvzResults,
  selectPvzPoint,
  tabOpenPvz,
} from "../modal-self-pickup/pvz-tab.js";
import { modalSelfPickupOpen } from "../modal-self-pickup/modal-self-pickup-open.js";
import { tabOpenSelfPickup } from "../modal-self-pickup/recipes-tab.js";
import { dopAccordion } from "../modal-self-pickup/dop-accordion.js";
import { otherPeopleAccordion } from "../modal-self-pickup/other-people-accordion.js";
import { modalChoosePvzOpen } from "../modal-choose-pvz/modal-choose-pvz-open.js";
import { tabOpenSelf } from "./self-tab.js";
import {
  clearSelfPickupSelect,
  fillChoosePvz,
  fillSelfPickupSelect,
  getSelectedWarehouse,
  loadSelfPickupState,
  readWarehouse,
  selectWarehouse,
} from "./self-pickup-select.js";
import { choosePointCheckbox } from "./choose-point-checkbox.js";
import { openModalSelectInfo } from "./open-modal-select-info.js";
import { tabAddRecipient } from "../modal-add-recipient/add-recipinet-tab.js";
import { modalChooseRecipientAdd } from "../modal-choose-recipient/modal-choose-recipient-add.js";
import { chooseRecipient } from "../modal-choose-recipient/choose-recipient.js";
import { initOtherRecipient, setOtherRecipient } from "./other-recipient.js";
import { initSelectedCar, saveSelectedCar } from "./car-recipient.js";
import { modalPassportRecipientOpen } from "../modal-passport-recipient/modal-passport-recipient-open.js";
import { modalAddCarOpen } from "../modal-add-car/modal-add-car-open.js";
import { carFormValidation } from "../modal-add-car/car-form-validation.js";
import { chooseCar } from "../modal-choose-car/choose-car.js";
import { modalChooseCarAdd } from "../modal-choose-car/modal-choose-car-add.js";
import { dadataInit } from "../../reused-js/dadata-init.js";
import { initAddressPostalCode } from "../modal-add-address/address-postal-code.js";
import { modalAddAddressOpen } from "../modal-add-address/modal-add-address-open.js";
import { addressFormValidation } from "../modal-add-address/car-form-validation.js";
import { chooseAddress } from "../modal-choose-address/choose-address.js";
import { modalChooseAddressAdd } from "../modal-choose-address/modal-choose-address-add.js";
import { tabChooseDelivery } from "./choose-delivery-tab.js";
import { dopPreferredAccordion } from "../modal-preferred-warehouse/dop-accordion.js";
import { modalPreferredWarehouseOpen } from "../modal-preferred-warehouse/modal-preferred-warehouse-open.js";
import {
  clearSelectedPreferredWarehouse,
  initPreferredWarehouseSelection,
  loadSelectedPreferredWarehouse,
  renderPreferredWarehouseItems,
  setSelectedPreferredWarehouse,
  updateActiveItem,
} from "../modal-preferred-warehouse/preferred-warehouse.js";
import {
  bindPreferredWarehouseClean,
  renderPreferredWarehouseDisplay,
} from "./preferred-warehouse-display.js";
import {
  modalPreferredWarehouseCleanOpen
} from "../modal-preferred-warehouse-clean/modal-preferred-warehouse-clean-open.js";
export function initOrderPage({
  addressSaveOrder,
  carsSaveOrder,
  placemarksByDeliveryTab,
  placemarksPreferredWarehouse,
  recipientsOrder,
}) {
  choosePointCheckbox();
  const tabsRecipes = tabOpenSelfPickup();
  tabsRecipes.init();

  const selfRoot = document.querySelector(".modal-self-pickup");
  const chooseRoot = document.querySelector(".modal-choose-pvz");
  const selfMapSlot = selfRoot.querySelector(".map__container");
  const chooseMapSlot = chooseRoot.querySelector(".map__container");

  modalPassportRecipientOpen();
  modalAddCarOpen();
  carFormValidation();
  initSelectedCar();
  openModalSelectInfo();
  dadataInit();
  initAddressPostalCode();
  modalAddAddressOpen();
  addressFormValidation();
  modalPreferredWarehouseCleanOpen();
  renderPreferredWarehouseItems(placemarksPreferredWarehouse);

  const preferredWarehouseModal = modalPreferredWarehouseOpen({
    onOpen: updateActiveItem,
  });

  initPreferredWarehouseSelection(placemarksPreferredWarehouse, (warehouse) => {
    preferredWarehouseModal.close();
    renderPreferredWarehouseDisplay(warehouse);
  });

  const savedPreferredWarehouse = loadSelectedPreferredWarehouse();
  if (savedPreferredWarehouse) {
    setSelectedPreferredWarehouse(savedPreferredWarehouse.id);
    renderPreferredWarehouseDisplay(savedPreferredWarehouse);
  } else {
    renderPreferredWarehouseDisplay(null);
  }

  bindPreferredWarehouseClean(() => {
    clearSelectedPreferredWarehouse();
    renderPreferredWarehouseDisplay(null);
  });

  dopPreferredAccordion();

  const tabChooseDeliveryInit = tabChooseDelivery();
  tabChooseDeliveryInit.init();

  const chooseAddressModal = modalChooseAddressAdd();
  const addressSearchInput = document.getElementById("order-address-search");
  chooseAddress({
    addresses: addressSaveOrder,
    onConfirm: (address) => {
      chooseAddressModal.close();
      if (addressSearchInput) addressSearchInput.value = address.address;
    },
  });

  const chooseCarModal = modalChooseCarAdd();
  chooseCar({
    cars: carsSaveOrder,
    onConfirm: (car) => {
      chooseCarModal.close();
      saveSelectedCar(car);
    },
  });

  otherPeopleAccordion();
  const chooseRecipientModal = modalChooseRecipientAdd();
  chooseRecipient({
    recipients: recipientsOrder,
    onConfirm: (recipient) => {
      chooseRecipientModal.close();
      setOtherRecipient(recipient);
    },
  });
  initOtherRecipient();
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

  document.querySelectorAll(".modal-self-pickup__choose").forEach((button) => {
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
