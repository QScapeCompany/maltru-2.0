/*import { centerMapOnCity } from './map-init.js';
import {getCookie} from "../modal-your-city/modal-your-city.js";

// Глобальные переменные для хранения состояния
let selectedCountry = 'russia';
let selectedCity = 'Москва';
let selectedCityParent = 'Москве';
let selectedCoordinates = null;
let modalTownsData = {}; // Переменная для хранения данных

// Функция для создания группы городов
function createTownGroup(letter, towns, country) {
    const townGroup = document.createElement('div');
    townGroup.className = 'cities-popup__town';

    // Создаем элемент для буквы
    const abbreviationSpan = document.createElement('span');
    abbreviationSpan.className = 'cities-popup__town-abbreviation';
    abbreviationSpan.textContent = letter;

    // Создаем список городов
    const townsList = document.createElement('ul');
    townsList.className = 'cities-popup__town-items';

    // Сортируем названия городов по алфавиту
    const sortedTowns = Object.keys(towns).sort();

    // Добавляем каждый город в список
    sortedTowns.forEach(townName => {
        const townItem = document.createElement('li');
        townItem.className = 'cities-popup__town-items__li';
        townItem.textContent = townName;

        // Добавляем data-атрибуты
        townItem.dataset.country = country;
        townItem.dataset.city = townName;
        const cityData = towns[townName];
        townItem.dataset.coordinates = JSON.stringify(cityData.coordinationPoint);

        // Добавляем класс color-gold для выбранного города
        if (country === selectedCountry && townName === selectedCity) {
            townItem.classList.add('color-gold');
        }

        // Добавляем обработчик клика на город
        townItem.addEventListener('click', () => {
            selectCity(country, townName, cityData);
        });

        townsList.appendChild(townItem);
    });

    townGroup.appendChild(abbreviationSpan);
    townGroup.appendChild(townsList);

    return townGroup;
}

// Функция для выбора города
function selectCity(country, cityName, cityData) {
    // Удаляем класс color-gold у всех городов
    document.querySelectorAll('.cities-popup__town-items__li').forEach(li => {
        li.classList.remove('color-gold');
    });

    // Добавляем класс color-gold выбранному городу
    const selectedItem = document.querySelector(`[data-country="${country}"][data-city="${cityName}"]`);
    if (selectedItem) {
        selectedItem.classList.add('color-gold');
    }

    // Обновляем глобальные переменные
    selectedCountry = country;
    selectedCity = cityName;
    // Берем genitiveName из данных города, если он есть, иначе используем cityName
    selectedCityParent = cityData.genitiveName || cityName;
    selectedCoordinates = cityData.coordinationPoint;

    // Обновляем текст в блоке САЛОНЫ В...
    updateCityDisplay();

    // Центрируем карту по выбранному городу
    centerMapOnCity(country, cityName);

    // Закрываем попап (опционально, раскомментируйте если нужно)
    // closeCitiesPopup();

    if (window.updateSelectedCity) {
        window.updateSelectedCity(country, cityName, cityData);
    }
}

// Функция для обновления отображения выбранного города
function updateCityDisplay() {
    const cityDisplayElement = document.querySelector('.map__container-overlay p');
    if (cityDisplayElement) {
        // Обновляем текст, сохраняя структуру "САЛОНЫ\nВ ГОРОДЕ"
        const lines = cityDisplayElement.innerHTML.split('<br>');
        if (lines.length === 2) {
            // Используем selectedCityParent (genitiveName) в нужном падеже
            cityDisplayElement.innerHTML = `${lines[0]}<br>В ${selectedCityParent.toUpperCase()}`;
        } else {
            cityDisplayElement.innerHTML = `САЛОНЫ<br>В ${selectedCityParent.toUpperCase()}`;
        }
    }

    console.log(`Выбран город: ${selectedCity} (в ${selectedCityParent}), страна: ${selectedCountry}`);
}

// Функция для переключения вкладок
function switchTab(country) {
    // Обновляем активный таб
    document.querySelectorAll('.cities-popup__header-tab').forEach(tab => {
        if (tab.dataset.town === country) {
            tab.classList.add('cities-popup__header-tab-active');
        } else {
            tab.classList.remove('cities-popup__header-tab-active');
        }
    });

    // Показываем/скрываем контент стран
    document.querySelectorAll('.cities-popup__towns').forEach(container => {
        if (container.id === `cities-${country}`) {
            container.style.display = 'flex';
        } else {
            container.style.display = 'none';
        }
    });

    // Обновляем текущую страну
    selectedCountry = country;

    // Если для выбранной страны нет выбранного города, выбираем первый
    if (!modalTownsData[country]) return;

    const countryLetters = Object.keys(modalTownsData[country]).sort();
    if (countryLetters.length > 0) {
        const firstLetter = countryLetters[0];
        const firstCity = Object.keys(modalTownsData[country][firstLetter])[0];
        const cityData = modalTownsData[country][firstLetter][firstCity];

        // Если текущий выбранный город не из этой страны, выбираем первый город
        const currentCityInCountry = Object.keys(modalTownsData[selectedCountry] || {}).some(letter =>
            modalTownsData[selectedCountry][letter] && modalTownsData[selectedCountry][letter][selectedCity]
        );

        if (!currentCityInCountry) {
            selectCity(country, firstCity, cityData);
        }
    }
}

// Инициализация табов
function initializeTabs() {
    // Добавляем обработчики клика на табы
    document.querySelectorAll('.cities-popup__header-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const country = tab.dataset.town;
            switchTab(country);
        });
    });

    // Инициализируем начальный город из cookie или дефолтный
    const selectedCityCookie = getCookie('userCity');
    const selectedCountryCookie = getCookie('userCountry');

    if (selectedCityCookie && selectedCountryCookie) {
        // Ищем город в данных
        const countryData = modalTownsData[selectedCountryCookie];
        if (countryData) {
            const letters = Object.keys(countryData).sort();
            for (const letter of letters) {
                if (countryData[letter] && countryData[letter][selectedCityCookie]) {
                    const cityData = countryData[letter][selectedCityCookie];
                    selectCity(selectedCountryCookie, selectedCityCookie, cityData);
                    break;
                }
            }
        }
    }

    // По умолчанию показываем Россию
    switchTab('russia');
}

// Функция для открытия/закрытия попапа
function initializePopup() {
    const popup = document.querySelector('.cities-popup');
    const openButton = document.getElementById('.open-cities-popup');
    const closeButton = document.getElementById('.cities-popup-close');

    if (!popup) return;

    // Скрываем попап по умолчанию
    popup.style.display = 'none';

    // Обработчик открытия попапа
    if (openButton) {
        openButton.addEventListener('click', () => {
            popup.style.display = 'flex';
            // Гарантируем, что отображается правильная страна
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
}

// Основная функция для заполнения городов
export function populateCities(townsData = {}) {
    // Сохраняем данные в глобальную переменную
    modalTownsData = townsData;

    Object.keys(modalTownsData).forEach(country => {
        const container = document.getElementById(`cities-${country}`);
        if (!container) return;

        if (country === 'russia') {
            // Для России - 3 колонки
            container.innerHTML = `
                <div class="cities-popup__column" id="russia-col-1"></div>
                <div class="cities-popup__column" id="russia-col-2"></div>
                <div class="cities-popup__column" id="russia-col-3"></div>
            `;

            const columns = [[], [], []];
            const letters = Object.keys(modalTownsData.russia).sort();

            letters.forEach(letter => {
                if (letter <= 'И') {
                    columns[0].push({ letter, data: modalTownsData.russia[letter] });
                } else if (letter <= 'Р') {
                    columns[1].push({ letter, data: modalTownsData.russia[letter] });
                } else {
                    columns[2].push({ letter, data: modalTownsData.russia[letter] });
                }
            });

            columns.forEach((colData, index) => {
                const colElement = document.getElementById(`russia-col-${index + 1}`);
                if (colElement) {
                    colData.forEach(item => {
                        colElement.appendChild(createTownGroup(item.letter, item.data, country));
                    });
                }
            });

        } else {
            // Для других стран - одна колонка
            container.innerHTML = '';
            Object.keys(modalTownsData[country])
                .sort()
                .forEach(letter => {
                    container.appendChild(createTownGroup(letter, modalTownsData[country][letter], country));
                });
        }
    });

    // Инициализируем табы и попап
    initializeTabs();
    initializePopup();
    updateCityDisplay(); // Обновляем отображение города по умолчанию
}*/
