import { marksLayoutSvg, warehouseMarkerSvg } from "../../reused-js/const.js";
import { getCookie } from "../test-function/modal-town-your.js";
import mapCustomization from "../test-function/customization.json";

export let map = null;
export let placemarkObjects = {};

let placemarks = [];
let renderPlacemarks = () => {};
let focusPlacemarkById = () => {};

function normalizePlacemarks(data) {
  if (!data) return [];

  const isNestedByCity =
    Array.isArray(data) &&
    data.length > 0 &&
    Object.prototype.hasOwnProperty.call(data[0], "points");

  if (isNestedByCity) {
    return data.flatMap((group) =>
      group.points.map((point) => ({
        ...point,
        city: group.city,
      })),
    );
  }

  return Array.isArray(data) ? data : [];
}

export function setPlacemarks(placemarksData = []) {
  placemarks = normalizePlacemarks(placemarksData);
  renderPlacemarks();
}

export function focusPlacemark(id) {
  focusPlacemarkById(id);
}

export function attachMapTo(slot, mapId = "map") {
  const mapElement = document.getElementById(mapId);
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

export function mapInit({
  placemarks: placemarksData = [],
  onPointSelect = () => {},
  onPlacemarkClick = () => {},
  isPointSelected = () => false,
  theme = "default",
  container = "#map",
} = {}) {
  const mapContainer =
    typeof container === "string"
      ? document.querySelector(container)
      : container;

  window.console.log(
    "[mapInit] called with theme:",
    theme,
    "container:",
    container,
    "found:",
    !!mapContainer,
    "placemarks:",
    placemarksData,
  );

  if (!mapContainer) {
    window.console.error("[mapInit] Контейнер карты не найден:", container);
    return;
  }

  placemarkObjects = {};

  placemarks = normalizePlacemarks(placemarksData);

  const isWarehouseTheme = theme === "warehouse";

  let activeMarkerId = null;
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
    window.console.log("[mapInit] initMap started");
    try {
      // Пытаемся загрузить UI-компоненты
      const { YMapZoomControl } =
        await import("@yandex/ymaps3-default-ui-theme");
      const savedCoordinates = parseCoordinatesFromCookie();
      const center = getInitialCenter(placemarks);

      window.console.log("[mapInit] center:", center);

      // Задаём дефолтные параметры
      map = new YMap(mapContainer, {
        location: {
          center: center,
          zoom: 15,
        },
        zoomRange: { min: 4, max: 20 },
      });

      // Добавляем слой схематической карты
      map.addChild(new YMapDefaultSchemeLayer({ theme: "light" }));

      // Добавляем слой поверх карты с изображением геообъектов
      map.addChild(new YMapDefaultFeaturesLayer());

      window.console.log("[mapInit] map created");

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

      window.console.log("[mapInit] placemarks added");

      // Если есть сохраненные координаты, дополнительно центрируем
      if (savedCoordinates) {
        setTimeout(() => {
          centerMapOnCoordinates(savedCoordinates, 10);
        }, 500);
      }
    } catch (error) {
      window.console.error("[mapInit] Ошибка загрузки UI-компонентов:", error);
      // Продолжаем без UI-компонентов
      initMapWithoutUI();
    }
  }

  function initMapWithoutUI() {
    const center = getInitialCenter(placemarks);
    const savedCoordinates = parseCoordinatesFromCookie();

    map = new YMap(mapContainer, {
      location: {
        center: center,
        zoom: 5,
      },
      zoomRange: { min: 1, max: 15 },
    });

    // Добавляем слой схематической карты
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

    if (isWarehouseTheme) {
      content.innerHTML = `
        <div class="warehouse-addresses__marker-modal">
          <div class="warehouse-addresses__marker-modal__content">
            <div class="warehouse-addresses__marker-modal__body">
              <div class="warehouse-addresses__marker-modal__info">
                <div class="warehouse-addresses__marker-modal__title">Склад · ${markerData.name || ""}</div>
                <div class="warehouse-addresses__marker-modal__address">${markerData.address || ""}</div>
                <div class="warehouse-addresses__marker-modal__schedule">${markerData.schedule || ""}</div>
              </div>

              <a href="#" class="warehouse-addresses__marker-modal-relocate">
                Открыть в навигаторе

                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8.16675 2.33301H11.6667V5.83301" stroke-width="1.05" stroke="#2D6A3F"/>
                  <path d="M11.6667 2.33301L6.41675 7.58301" stroke-width="1.05" stroke="#2D6A3F"/>
                  <path d="M10.4999 7.58333V11.0833C10.4999 11.238 10.4385 11.3864 10.3291 11.4958C10.2197 11.6052 10.0713 11.6667 9.91658 11.6667H2.91659C2.76188 11.6667 2.6135 11.6052 2.50411 11.4958C2.39471 11.3864 2.33325 11.238 2.33325 11.0833V4.08333C2.33325 3.92862 2.39471 3.78025 2.50411 3.67085C2.6135 3.56146 2.76188 3.5 2.91659 3.5H6.41658" stroke-width="1.05" stroke="#2D6A3F"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      `;

      const relocateLink = content.querySelector(
        ".warehouse-addresses__marker-modal-relocate",
      );
      if (relocateLink && markerData.coordinatorsPoint) {
        const coords = markerData.coordinatorsPoint.map(Number).join(",");
        relocateLink.href = `https://yandex.ru/maps/?rtext=~${coords}`;
        relocateLink.target = "_blank";
        relocateLink.rel = "noopener noreferrer";
      }

      return content;
    }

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
                            Выбрать этот ПВЗ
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

    markerElement.classList.toggle("active", isActive);

    if (isWarehouseTheme) return;

    if (isActive) {
      svgMarker.style.fill = "#91844F";
    } else {
      svgMarker.style.fill = "#FF5A5A";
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
      const markerElement = createMarkerElement(key);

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

        if (isWarehouseTheme) {
          onPlacemarkClick(placemarkData);
        }
      });

      // Добавляем метку на карту
      map.addChild(placemark);
      placemarkObjects[key] = placemark;
    });
  }

  //Функция для создания элемента метки
  function createMarkerElement(key) {
    const element = document.createElement("div");
    element.className = isWarehouseTheme
      ? "yandex-marker yandex-marker--warehouse"
      : "yandex-marker";
    element.style.cursor = "pointer";
    element.style.position = "relative";
    element.setAttribute("data-marker-id", key);

    // 1. СНАЧАЛА добавляем SVG
    element.innerHTML = isWarehouseTheme ? warehouseMarkerSvg : marksLayoutSvg;

    // 2. ПОТОМ ищем SVG элемент для изменения
    if (!isWarehouseTheme) {
      const svgMarker =
        element.querySelector(".marker__svg") || element.querySelector("svg");
      if (svgMarker) {
        svgMarker.style.fill = "#FF5A5A";
      }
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
  if (typeof ymaps3 === "undefined") {
    window.console.error("[mapInit] ymaps3 не загружен");
    return;
  }

  window.console.log("[mapInit] ymaps3 ready, waiting...");
  ymaps3.ready.then(initMap).catch((error) => {
    window.console.error("[mapInit] ymaps3.ready error:", error);
  });
}
