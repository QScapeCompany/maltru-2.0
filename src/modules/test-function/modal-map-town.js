/*// map-cities.js
import { initializeCitiesData, populateModalCities } from './cities-data.js';
import { centerMapOnCity } from './map-init.js';
import { getCookie } from "./modal-your-city/modal-your-city.js";

// Глобальные переменные
let selectedCountry = 'russia';
let selectedCity = 'Москва';
let selectedCityParent = 'Москве';

// Основная функция для инициализации карты с городами
export function initializeMapCities(townsData) {
    // Инициализируем общие данные
    initializeCitiesData(townsData);

    // Проверяем cookie для установки начального города
    const selectedCityCookie = getCookie('userCity');
    const selectedCountryCookie = getCookie('userCountry');

    if (selectedCityCookie && selectedCountryCookie) {
        selectedCountry = selectedCountryCookie;
        selectedCity = selectedCityCookie;

        // Получаем данные города для правильного падежа
        const cityData = getCityData(selectedCountry, selectedCity);
        selectedCityParent = cityData ? cityData.genitiveName : selectedCity;

        // Обновляем отображение
        updateCityDisplay();
    }

    // Заполняем попап с городами для карты
    const popupContainer = document.querySelector('.cities-popup');
    if (popupContainer) {
        // Заполняем контейнеры
        populateModalCities('cities-russia', selectedCountry, selectedCity);
        populateModalCities('cities-belarus', selectedCountry, selectedCity);

        // Инициализируем управление попапом
        initializePopup();
    }
}

// Функция для выбора города
export function selectCity(country, cityName) {
    const cityData = getCityData(country, cityName);
    if (!cityData) return;

    // Обновляем глобальные переменные
    selectedCountry = country;
    selectedCity = cityName;
    selectedCityParent = cityData.genitiveName || cityName;

    // Обновляем отображение
    updateCityDisplay();

    // Центрируем карту
    centerMapOnCity(country, cityName);

    // Обновляем данные в обоих модалках
    if (window.updateAllCityModals) {
        window.updateAllCityModals(country, cityName);
    }
}

// Функция для обновления отображения города
function updateCityDisplay() {
    const cityDisplayElement = document.querySelector('.map__container-overlay p');
    if (cityDisplayElement) {
        const lines = cityDisplayElement.innerHTML.split('<br>');
        if (lines.length === 2) {
            cityDisplayElement.innerHTML = `${lines[0]}<br>В ${selectedCityParent.toUpperCase()}`;
        } else {
            cityDisplayElement.innerHTML = `САЛОНЫ<br>В ${selectedCityParent.toUpperCase()}`;
        }
    }
}

// Функция для инициализации попапа
function initializePopup() {
    const popup = document.querySelector('.cities-popup');
    const openButton = document.getElementById('open-cities-popup');
    const closeButton = document.getElementById('cities-popup-close');

    if (!popup) return;

    // Скрываем попап по умолчанию
    popup.style.display = 'none';

    // Обработчик открытия попапа
    if (openButton) {
        openButton.addEventListener('click', () => {
            popup.style.display = 'flex';
            // Активируем нужную вкладку
            switchTab(selectedCountry);
        });
    }

    // Обработчик закрытия попапа
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            popup.style.display = 'none';
        });
    }

    // Закрытие по клику вне попапа
    document.addEventListener('click', (e) => {
        if (popup.style.display === 'flex' &&
            !popup.contains(e.target) &&
            e.target !== openButton) {
            popup.style.display = 'none';
        }
    });

    // Закрытие по ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popup.style.display === 'flex') {
            popup.style.display = 'none';
        }
    });

    // Инициализация табов
    initializeTabs();

    // Обработчики клика на города
    setupPopupCityHandlers(popup);
}

// Функция переключения вкладок
function switchTab(country) {
    document.querySelectorAll('.cities-popup__header-tab').forEach(tab => {
        tab.classList.toggle('cities-popup__header-tab-active', tab.dataset.town === country);
    });

    document.querySelectorAll('.cities-popup__towns').forEach(container => {
        container.style.display = container.id === `cities-${country}` ? 'flex' : 'none';
    });
}

// Инициализация табов
function initializeTabs() {
    document.querySelectorAll('.cities-popup__header-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const country = tab.dataset.town;
            switchTab(country);
        });
    });
}

// Настройка обработчиков клика на города в попапе
function setupPopupCityHandlers(popup) {
    popup.addEventListener('click', function(e) {
        const cityItem = e.target.closest('.cities-popup__town-items__li');
        if (cityItem) {
            const country = cityItem.dataset.country;
            const cityName = cityItem.dataset.city;

            // Выбираем город
            selectCity(country, cityName);

            // Закрываем попап
            popup.style.display = 'none';
        }
    });
}

// Глобальная функция для обновления всех модалок
window.updateAllCityModals = function(country, cityName) {
    // Обновляем обе модалки
    populateModalCities('cities-russia', country, cityName);
    populateModalCities('cities-belarus', country, cityName);
};*/
