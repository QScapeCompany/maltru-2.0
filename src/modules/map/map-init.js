import { marksLayoutSvg } from "../../reused-js/const.js";
import { getCookie } from "../test-function/modal-town-your.js";

export let map = null;
export let placemarkObjects = {};

let placemarks = [];
let modalTownsPlacemarks = {};
let renderPlacemarks = () => {};
let focusPlacemarkById = () => {};

export function setPlacemarks(placemarksData = []) {
  placemarks = placemarksData;
  renderPlacemarks();
}

export function focusPlacemark(id) {
  focusPlacemarkById(id);
}

export function attachMapTo(slot) {
  const mapElement = document.getElementById("map");
  if (!mapElement || !slot) return;

  slot.appendChild(mapElement);
  window.dispatchEvent(new Event("resize"));
}

// Функция для парсинга координат из куки
function parseCoordinatesFromCookie() {
  const coordCookie = getCookie("userCoordinationPoint");
  if (!coordCookie) return null;

  // Если координаты закодированы как "43.9361%2C56.2965"
  const decoded = decodeURIComponent(coordCookie);

  // Разделяем по запятой
  const parts = decoded.split(",");

  if (parts.length === 2) {
    const lng = parseFloat(parts[0].trim());
    const lat = parseFloat(parts[1].trim());

    if (!isNaN(lng) && !isNaN(lat)) {
      return [lng, lat];
    }
  }

  return null;
}

export function centerMapOnCoordinates(coordinates, zoom = 10) {
  if (!map) return;

  // Если coordinates - строка, парсим её
  let lng, lat;

  if (typeof coordinates === "string") {
    const parts = coordinates.split(",");
    lng = parseFloat(parts[0]);
    lat = parseFloat(parts[1]);
  } else if (Array.isArray(coordinates)) {
    [lng, lat] = coordinates;
  } else {
    console.error("Неправильный формат координат:", coordinates);
    return;
  }

  if (isNaN(lng) || isNaN(lat)) {
    console.error("Не удалось распарсить координаты:", coordinates);
    return;
  }

  map.setLocation({
    center: [lng, lat],
    zoom: zoom,
    duration: 400,
  });
}

// Функция для центрирования по городу с проверкой кук
export function centerMapOnCity(country, cityName, customCoordinates = null) {
  if (!map) return;

  // Сначала проверяем куки
  const savedCoordinates = parseCoordinatesFromCookie();

  if (savedCoordinates) {
    console.log("Центрируем по координатам из куки:", savedCoordinates);
    centerMapOnCoordinates(savedCoordinates, 10);
    return;
  }

  // Если переданы кастомные координаты, используем их
  if (customCoordinates) {
    centerMapOnCoordinates(customCoordinates, 10);
    return;
  }

  // Иначе ищем в modalTownsPlacemarks
  if (!modalTownsPlacemarks[country]) {
    console.warn(`Страна ${country} не найдена в данных`);
    centerMapOnCoordinates([55.751574, 37.573856], 10);
    return;
  }

  const countryData = modalTownsPlacemarks[country];
  const letters = Object.keys(countryData);

  for (const letter of letters) {
    if (countryData[letter] && countryData[letter][cityName]) {
      const cityData = countryData[letter][cityName];
      if (cityData.coordinationPoint) {
        centerMapOnCoordinates(cityData.coordinationPoint, 10);
        return;
      }
    }
  }

  console.warn(`Город ${cityName} не найден в modalTownsPlacemarks`);
  centerMapOnCoordinates([55.751574, 37.573856], 10);
}

// Функция для центрирования при инициализации карты
function centerMapOnSavedLocation() {
  const savedCoordinates = parseCoordinatesFromCookie();

  if (savedCoordinates) {
    console.log(
      "Инициализация карты по сохраненным координатам:",
      savedCoordinates,
    );

    // Небольшая задержка для гарантии инициализации карты
    setTimeout(() => {
      if (map) {
        centerMapOnCoordinates(savedCoordinates, 10);
      }
    }, 100);
  }
}

export function mapInit({
  placemarks: placemarksData = [],
  modalTownsPlacemarks: townsData = {},
  marksLayoutSvg: customMarksLayoutSvg = marksLayoutSvg,
  onPointSelect = () => {},
  isPointSelected = () => false,
} = {}) {
  placemarkObjects = {};

  placemarks = placemarksData;
  modalTownsPlacemarks = townsData;

  let activeMarkerId = null;
  let hoverTimeout = null;
  let currentBalloon = null;

  // Используем базовые импорты из ymaps3
  const {
    YMap,
    YMapMarker,
    YMapDefaultSchemeLayer,
    YMapDefaultFeaturesLayer,
    YMapControls,
    YMapListener,
  } = ymaps3;

  async function initMap() {
    try {
      // Пытаемся загрузить UI-компоненты
      const { YMapZoomControl } =
        await import("@yandex/ymaps3-default-ui-theme");
      const savedCoordinates = parseCoordinatesFromCookie();
      const center = getInitialCenter(placemarks);

      // Задаём дефолтные параметры
      map = new YMap(document.getElementById("map"), {
        location: {
          center: center,
          zoom: 15,
        },
        zoomRange: { min: 4, max: 20 },
      });

      // Добавляем слой схематической карты с темой - светлая
      map.addChild(new YMapDefaultSchemeLayer({ theme: "light" }));

      // Добавляем слой поверх карты с изображением геообъектов
      map.addChild(new YMapDefaultFeaturesLayer());

      // Теперь YMapZoomControl доступен после импорта
      map.addChild(
        // Здесь размещаем контролы справа
        new YMapControls({ position: "left" })
          // Добавляем контрол зума
          .addChild(new YMapZoomControl({ easing: "linear" })),
      );

      // Добавляем слушатель кликов по карте для закрытия балуна
      map.addChild(
        new YMapListener({
          onClick: () => closeBalloon(),
        }),
      );

      // Создаем метки
      createAndAddPlacemarks(placemarks);

      // Если есть сохраненные координаты, дополнительно центрируем
      if (savedCoordinates) {
        setTimeout(() => {
          centerMapOnCoordinates(savedCoordinates, 10);
        }, 500);
      }
    } catch (error) {
      console.error("Ошибка загрузки UI-компонентов:", error);
      // Продолжаем без UI-компонентов
      initMapWithoutUI();
    }
  }

  function initMapWithoutUI() {
    const center = getInitialCenter(placemarks);
    const savedCoordinates = parseCoordinatesFromCookie();

    map = new YMap(document.getElementById("map"), {
      location: {
        center: center,
        zoom: 5,
      },
      zoomRange: { min: 1, max: 15 },
    });

    map.addChild(new YMapDefaultSchemeLayer({ theme: "light" }));
    map.addChild(new YMapDefaultFeaturesLayer());

    // Добавляем слушатель кликов по карте для закрытия балуна
    map.addChild(
      new YMapListener({
        onClick: () => closeBalloon(),
      }),
    );

    createAndAddPlacemarks(placemarks);

    // Если есть сохраненные координаты, дополнительно центрируем
    if (savedCoordinates) {
      setTimeout(() => {
        centerMapOnCoordinates(savedCoordinates, 10);
      }, 500);
    }
  }

  //Создание центра относительно выбранной точки, дефолтно - центр нулевой точки, либо return
  function getInitialCenter(placemarks) {
    if (placemarks && Object.keys(placemarks).length > 0) {
      const firstKey = Object.keys(placemarks)[0];
      const obj = placemarks[firstKey];

      if (obj && obj.coordinatorsPoint) {
        // Преобразуем строки в числа для новой версии API
        return [
          parseFloat(obj.coordinatorsPoint[0]),
          parseFloat(obj.coordinatorsPoint[1]),
        ];
      }
    }

    return [55.751574, 37.573856]; // Центр по умолчанию (Москва)
  }

  // Функция создания содержимого балуна
  const createPopupContent = (markerData) => {
    const content = document.createElement("div");
    content.classList.add("balloon");
    content.id = "balloon";

    // Заполняем данные из markerData
    const metroHTML =
      markerData.metro && markerData.metro !== "м. Не создано"
        ? `<div class="marker-modal__metro">${markerData.metro}</div>`
        : "";

    const phone2HTML = markerData.phone_2
      ? `<div class="marker-modal__mobile-2">${markerData.phone_2}</div>`
      : "";

    const salonHref = `/map-card/map-card.html?salon=${encodeURIComponent(markerData.id)}`;

    content.innerHTML = `
            <div class="marker-modal">
                <div class="marker-modal__content">
                  <div class="marker-modal__content-name-delivery">
                    <img src="${markerData.name_delivery || ""}" alt="">
                  </div>
                    <button class="marker-modal__close" id="marker-modal-close">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.5 4L4 12.5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#191919"/>
                        <path d="M4 4L11.5 12.5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#191919"/>
                      </svg>
                    </button>
                    
                    <div class="marker-modal__body" id="marker-modal-body">
                        <div class="marker-modal__info">
                            <div class="marker-modal__address">${markerData.address || ""}</div>
                            <div class="marker-modal__schedule">${markerData.schedule || ""}</div>
                            <div class="marker-modal__delivery-time">${markerData.delivery_time || ""}</div>
                        </div>

                        <button class="btn-green">
                            Выбрать этот ПВЗ
                        </button>
                    </div>
                </div>
            </div>
        `;

    // Добавляем обработчик закрытия
    const closeBtn = content.querySelector("#marker-modal-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeBalloon();
      });
    }

    const selectButton = content.querySelector(".btn-green");
    if (selectButton) {
      const markSelected = () => {
        selectButton.textContent = "Выбрано";
        selectButton.classList.add("btn-green-disabled");
      };

      if (isPointSelected(markerData)) markSelected();

      selectButton.addEventListener("click", (e) => {
        e.stopPropagation();
        if (isPointSelected(markerData)) return;

        onPointSelect(markerData);
        markSelected();
      });
    }

    // Обработчик для ссылки "Подробнее"
    const detailsLink = content.querySelector("#cost-calculation-open");
    if (detailsLink) {
      detailsLink.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        // Здесь можно добавить логику для открытия дополнительной информации
        console.log("Открыть подробности для:", markerData.name);
      });
    }

    return content;
  };

  // Функция обновления содержимого балуна
  const updatePopupContent = (markerId) => {
    const markerData = placemarks[markerId];
    if (!markerData) return null;

    return createPopupContent(markerData);
  };

  // Функция открытия балуна
  const openBalloon = (markerId, coordinates) => {
    // Закрываем предыдущий балун если есть
    closeBalloon();

    // Обновляем активную метку
    activeMarkerId = markerId;

    // Получаем данные метки
    const markerData = placemarks[markerId];
    if (!markerData) return;

    // Создаем содержимое балуна
    const balloonContent = updatePopupContent(markerId);
    if (!balloonContent) return;

    // Создаем маркер для балуна
    currentBalloon = new YMapMarker(
      {
        coordinates: coordinates,
        // Смещаем балун выше метки
        coordinatesOffset: [0, -70],
        zIndex: 1,
        properties: {
          id: "balloon-" + markerId,
          balloon: true,
        },
      },
      balloonContent,
    );

    // Добавляем балун на карту
    map.addChild(currentBalloon);

    // Центрируем карту на метке с небольшим смещением
    map.setLocation({
      center: coordinates,
      zoom: 14,
      duration: 400,
    });

    // Обновляем стиль активной метки
    updateMarkerStyle(markerId, true);
  };

  // Функция закрытия балуна
  const closeBalloon = () => {
    if (currentBalloon) {
      map.removeChild(currentBalloon);
      currentBalloon = null;
    }

    if (activeMarkerId) {
      updateMarkerStyle(activeMarkerId, false);
      activeMarkerId = null;
    }
  };

  // Функция обновления стиля метки
  const updateMarkerStyle = (markerId, isActive) => {
    const markerElement = document.querySelector(
      `[data-marker-id="${markerId}"]`,
    );
    if (!markerElement) return;

    const svgMarker = markerElement.querySelector("svg");
    if (!svgMarker) return;

    if (isActive) {
      svgMarker.style.fill = "#91844F";
      markerElement.classList.add("active");
    } else {
      svgMarker.style.fill = "#FF5A5A";
      markerElement.classList.remove("active");
    }
  };

  //Создание и добавление меток
  function createAndAddPlacemarks(placemarks) {
    if (!placemarks || Object.keys(placemarks).length === 0) {
      console.warn("Нет данных для создания меток");
      return;
    }

    Object.keys(placemarks).forEach((key) => {
      const placemarkData = placemarks[key];

      if (
        !placemarkData.coordinatorsPoint ||
        !Array.isArray(placemarkData.coordinatorsPoint)
      ) {
        console.error(`Неверные данные для метки ${key}`, placemarkData);
        return;
      }

      // Преобразуем координаты из строк в числа
      const coordinates = [
        parseFloat(placemarkData.coordinatorsPoint[0]),
        parseFloat(placemarkData.coordinatorsPoint[1]),
      ];

      // Создаем DOM-элемент для метки
      const markerElement = createMarkerElement(key, placemarkData);

      // Создаем метку в новой версии API
      const placemark = new YMapMarker(
        {
          coordinates: coordinates,
          zIndex: 100,
          properties: {
            id: key,
            name: placemarkData.name,
            balloonContent: placemarkData.description || placemarkData.name,
          },
        },
        markerElement,
      );

      // Добавляем обработчик клика
      markerElement.addEventListener("click", (event) => {
        event.stopPropagation();

        // Если балун уже открыт для этой метки - закрываем
        if (activeMarkerId === key && currentBalloon) {
          closeBalloon();
        } else {
          // Иначе открываем балун
          openBalloon(key, coordinates);
        }
      });

      // Добавляем метку на карту
      map.addChild(placemark);
      placemarkObjects[key] = placemark;
    });
  }

  //Функция для создания элемента метки
  function createMarkerElement(key, placemarkData) {
    const element = document.createElement("div");
    element.className = "yandex-marker";
    element.style.cursor = "pointer";
    element.style.position = "relative";
    element.setAttribute("data-marker-id", key);

    // 1. СНАЧАЛА добавляем SVG
    element.innerHTML = marksLayoutSvg;

    // 2. ПОТОМ ищем SVG элемент для изменения
    const svgMarker =
      element.querySelector(".marker__svg") || element.querySelector("svg");
    if (svgMarker) {
      svgMarker.style.fill = "#FF5A5A";
    }

    return element;
  }

  renderPlacemarks = () => {
    if (!map) return;

    closeBalloon();
    Object.values(placemarkObjects).forEach((placemark) =>
      map.removeChild(placemark),
    );
    placemarkObjects = {};
    createAndAddPlacemarks(placemarks);

    const firstPoint = Object.values(placemarks)[0];
    if (firstPoint) {
      map.setLocation({
        center: firstPoint.coordinatorsPoint.map(Number),
        zoom: 13,
        duration: 400,
      });
    }
  };

  focusPlacemarkById = (id) => {
    if (!map) return;

    const markerId = Object.keys(placemarks).find(
      (key) => placemarks[key].id === id,
    );
    if (markerId === undefined) return;

    openBalloon(markerId, placemarks[markerId].coordinatorsPoint.map(Number));
  };

  // Инициализация карты
  ymaps3.ready.then(initMap);
}

window.centerMapOnCity = centerMapOnCity;
