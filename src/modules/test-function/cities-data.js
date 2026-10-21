// cities-data.js

import { centerMapOnCity } from "../map/map-init.js";
import { getCookie, setCookie } from "./modal-town-your.js";

// Глобальное состояние
let selectedCountry = 'russia';
let selectedCity = 'Москва';
let selectedCityParent = 'Москве';
let selectedCoordinates = ['37.619088', '55.751669'];

// Данные городов
let modalTownsData = {};

// Инициализация данных городов
export function initializeCityData(townsData) {
    modalTownsData = townsData;

    // Восстанавливаем выбранный город из cookie
    const savedCity = getCookie('userCity');
    const savedCountry = getCookie('userCountry');
    const savedCityParent = getCookie('userCityParent');
    const savedCoordinates = getCookie('userCoordinates');
    console.log(savedCoordinates || 'Данные не найдены пипец');

    if (savedCity && savedCountry) {
        selectedCity = savedCity;
        selectedCountry = savedCountry;
        selectedCityParent = savedCityParent || savedCity;
        selectedCoordinates = savedCoordinates;

        // Получаем координаты
        const cityData = getCityData(savedCountry, savedCity);
        if (cityData) {
            selectedCoordinates = cityData.coordinationPoint;
        }
    }

    return { selectedCountry, selectedCity, selectedCityParent, selectedCoordinates };
}

// Получение данных города
export function getCityData(country, city) {
    if (!modalTownsData[country]) return null;

    const letters = Object.keys(modalTownsData[country]).sort();
    for (const letter of letters) {
        if (modalTownsData[country][letter] && modalTownsData[country][letter][city]) {
            return modalTownsData[country][letter][city];
        }
    }
    return null;
}

// Вспомогательная функция для поиска города в данных
function findCityInData(cityName, townsData) {
    // Ищем город во всех странах
    const countries = Object.keys(townsData);

    for (const country of countries) {
        const letters = Object.keys(townsData[country] || {}).sort();

        for (const letter of letters) {
            const cities = Object.keys(townsData[country][letter] || {});

            for (const city of cities) {
                // Проверяем полное совпадение или частичное
                if (city === cityName ||
                    city.includes(cityName) ||
                    cityName.includes(city) ||
                    (cityName === 'Нижний Новгород' && city === 'Н. Новгород')) {
                    return {
                        country: country,
                        cityName: city,
                        cityData: townsData[country][letter][city]
                    };
                }
            }
        }
    }

    console.warn(`Город "${cityName}" не найден в данных`);
    return null;
}

// В функции selectCity убедитесь, что координаты правильно сохраняются
export function selectCity(country, cityName, cityData = null) {
    let finalCityData = cityData;

    if (!finalCityData) {
        finalCityData = getCityData(country, cityName);
    }

    if (!finalCityData && !selectedCoordinates) {
        console.error(`Город ${cityName} не найден в данных`);
        return;
    }

    selectedCountry = country;
    selectedCity = cityName;

    if (finalCityData) {
        selectedCityParent = finalCityData.genitiveName || cityName;
        selectedCoordinates = finalCityData.coordinationPoint;
    } else {
        selectedCityParent = cityName + 'е';
    }

    // Сохраняем в cookie
    setCookie('userCity', cityName);
    setCookie('userCountry', country);
    setCookie('userCityParent', selectedCityParent);

    // Сохраняем координаты как строку без кодирования или в правильном формате
    if (selectedCoordinates) {
        // Если координаты массив, преобразуем в строку
        if (Array.isArray(selectedCoordinates)) {
            setCookie('userCoordinationPoint', selectedCoordinates.join(','));
        } else {
            setCookie('userCoordinationPoint', selectedCoordinates.toString());
        }
    } else {
        setCookie('userCoordinationPoint', '');
    }

    // Центрируем карту
    if (selectedCoordinates) {
        centerMapOnCity(country, cityName);
    } else {
        console.warn('Нет координат для центрации карты');
    }

    updateAllCityModals();
    updateCityDisplay();
    console.log(`Выбран город: ${cityName} (${selectedCityParent}), страна: ${country}`);
}

// Обновление отображения города на карте
export function updateCityDisplay() {
    // Обновляем текст в блоке САЛОНЫ В...
    const cityDisplayElement = document.querySelector('.map__container-overlay p');
    if (cityDisplayElement && selectedCityParent) {
        const lines = cityDisplayElement.innerHTML.split('<br>');
        if (lines.length === 2) {
            cityDisplayElement.innerHTML = `${lines[0]}<br>В ${selectedCityParent.toUpperCase()}`;
        } else {
            cityDisplayElement.innerHTML = `САЛОНЫ<br>В ${selectedCityParent.toUpperCase()}`;
        }
    }

    // Обновляем текст в модалке выбора города
    const yourCityDisplay = document.querySelector('.modal-your-city__header-cities');
    if (yourCityDisplay) {
        yourCityDisplay.textContent = selectedCity;
    }
}

// Функция для обновления всех модалок с городами
function updateAllCityModals() {
    // Обновляем выделение в модалке 1 (cities-popup-modal)
    updateCityModalSelection('cities-popup-modal', selectedCountry, selectedCity);

    // Обновляем выделение в модалке 2 (cities-popup)
    updateCityModalSelection('cities-popup', selectedCountry, selectedCity);
}

// Обновление выделения в конкретной модалке
function updateCityModalSelection(modalClass, country, city) {
    const modal = document.querySelector(`.${modalClass}`);
    if (!modal) return;

    // Убираем выделение у всех городов
    modal.querySelectorAll('.cities-popup__town-items__li').forEach(item => {
        item.classList.remove('color-gold');
    });

    // Добавляем выделение выбранному городу
    const selectedItem = modal.querySelector(`[data-country="${country}"][data-city="${city}"]`);
    if (selectedItem) {
        selectedItem.classList.add('color-gold');
    }
}

// Инициализация модалки выбора города (первая модалка)
export function initializeYourCityModal(townsData, cityData) {
    initializeCityData(townsData);

    const modal = document.querySelector('.modal-your-city');
    const defaultCitiesName = document.querySelector('.modal-your-city__header-cities');

    if (!modal) return;

    // Функция для обновления видимости модалки выбора города
    function updateYourCityModal() {
        const cookiesAccepted = getCookie('cookiesAccepted');
        const hasSelectedCity = getCookie('userCity');
        const hasSelectedCountry = getCookie('userCountry');

        // Если куки ещё не приняты - скрываем модалку выбора города
        if (cookiesAccepted !== 'true') {
            modal.style.display = 'none';
            return;
        }

        // Если город уже выбран - скрываем модалку
        if (hasSelectedCity && hasSelectedCountry) {
            modal.style.display = 'none';

            setTimeout(() => {
                selectCity(hasSelectedCountry, hasSelectedCity);
            }, 100);

            return;
        }

        modal.style.display = 'flex';

        // Инициализируем содержимое модалки
        initModalContent();
    }

    // Функция инициализации содержимого модалки
    function initModalContent() {
        let cityName = '';
        let coordinates = null;
        let genitiveName = '';

        // Обрабатываем входные данные
        if (typeof cityData === 'string') {
            cityName = cityData.replace('?', '');
            const cityInData = findCityInData(cityName, townsData);
            if (cityInData) {
                selectedCountry = cityInData.country;
                selectedCity = cityInData.cityName;
                selectedCityParent = cityInData.cityData.genitiveName;
                selectedCoordinates = cityInData.cityData.coordinationPoint;
            }
        } else if (cityData && typeof cityData === 'object') {
            cityName = cityData.name ? cityData.name.replace('?', '') : '';
            coordinates = cityData.coordinates;
            genitiveName = cityData.genitiveName;

            if (cityName) {
                selectedCountry = 'russia';
                selectedCity = cityName;
                selectedCityParent = genitiveName || (cityName + 'е');
                selectedCoordinates = coordinates;
            }
        }

        if (defaultCitiesName) {
            defaultCitiesName.textContent = typeof cityData === 'string'
                ? cityData
                : (cityData.name || 'Москва');
        }

        // Инициализируем модалку с городами
        initializeCitiesPopupModal(townsData);

        // Кнопка "Да, верно"
        const confirmBtn = modal.querySelector('.order-a-call__btn');
        if (confirmBtn) {
            // Удаляем старый обработчик, чтобы не дублировать
            confirmBtn.replaceWith(confirmBtn.cloneNode(true));
            const newConfirmBtn = modal.querySelector('.order-a-call__btn');

            newConfirmBtn.addEventListener('click', () => {
                const cityToSave = selectedCity;
                const countryToSave = selectedCountry;
                const cityParentToSave = selectedCityParent;

                setCookie('userCity', cityToSave);
                setCookie('userCountry', countryToSave);
                setCookie('userCityParent', cityParentToSave);

                if (selectedCoordinates) {
                    if (Array.isArray(selectedCoordinates)) {
                        setCookie('userCoordinationPoint', selectedCoordinates.join(','));
                    } else {
                        setCookie('userCoordinationPoint', selectedCoordinates.toString());
                    }
                }

                modal.style.display = 'none';
                selectCity(countryToSave, cityToSave);
                updateCityDisplay();
            });
        }

        setTimeout(() => {
            updateAllCityModals();
        }, 100);
    }

    // Инициализация при загрузке
    updateYourCityModal();

    // Слушаем событие принятия кук
    document.addEventListener('cookiesAccepted', function() {
        setTimeout(() => {
            updateYourCityModal();
        }, 100);
    });

    // Альтернативно, можно слушать глобальное событие
    window.onCookiesAccepted = function() {
        setTimeout(() => {
            updateYourCityModal();
        }, 100);
    };
}

// Инициализация модалки городов для первой модалки
function initializeCitiesPopupModal(townsData) {
    const popup = document.querySelector('.cities-popup-modal');
    const openButton = document.getElementById('cities-popup-modal-open');
    const closeButton = document.getElementById('cities-popup-modal-close');
    const modal = document.querySelector('.modal-your-city');

    if (!popup) return;

    // Скрываем по умолчанию
    popup.style.display = 'none';

    // Заполняем данными
    populateCitiesModal(popup, townsData);

    // Обработчик открытия
    if (openButton) {
        openButton.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'none';
            popup.style.display = 'flex';
            switchTabInModal(popup, selectedCountry);
        });
    }

    // Обработчик закрытия
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            popup.style.display = 'none';
        });
    }

    // Обработчик клика на города
    setupModalCityClickHandlers(popup);
}

// Заполнение модалки данными
function populateCitiesModal(modalElement, townsData) {
    // Очищаем существующие данные
    const russiaContainer = modalElement.querySelector('#cities-russia');
    const belarusContainer = modalElement.querySelector('#cities-belarus');

    if (!russiaContainer || !belarusContainer) return;

    // Заполняем Россию
    if (townsData.russia) {
        populateCountryContainer(russiaContainer, 'russia', townsData.russia);
    }

    // Заполняем Беларусь
    if (townsData.belarus) {
        populateCountryContainer(belarusContainer, 'belarus', townsData.belarus);
    }

    // Инициализируем табы
    initializeModalTabs(modalElement);
}

// Заполнение контейнера для страны
function populateCountryContainer(container, countryCode, countryData) {
    const letters = Object.keys(countryData).sort();

    if (countryCode === 'russia') {
        // Для России - 3 колонки
        container.innerHTML = `
            <div class="cities-popup__column" id="${countryCode}-col-1"></div>
            <div class="cities-popup__column" id="${countryCode}-col-2"></div>
            <div class="cities-popup__column" id="${countryCode}-col-3"></div>
        `;

        const columns = [
            container.querySelector(`#${countryCode}-col-1`),
            container.querySelector(`#${countryCode}-col-2`),
            container.querySelector(`#${countryCode}-col-3`)
        ];

        const groupedLetters = [[], [], []];

        letters.forEach(letter => {
            if (letter <= 'И') {
                groupedLetters[0].push(letter);
            } else if (letter <= 'Р') {
                groupedLetters[1].push(letter);
            } else {
                groupedLetters[2].push(letter);
            }
        });

        groupedLetters.forEach((letterGroup, index) => {
            if (columns[index]) {
                letterGroup.forEach(letter => {
                    const townGroup = createTownGroup(letter, countryData[letter], countryCode);
                    columns[index].appendChild(townGroup);
                });
            }
        });
    } else {
        // Для других стран - одна колонка
        container.innerHTML = '';
        letters.forEach(letter => {
            const townGroup = createTownGroup(letter, countryData[letter], countryCode);
            container.appendChild(townGroup);
        });
    }
}

// Создание группы городов
function createTownGroup(letter, towns, country) {
    const groupDiv = document.createElement('div');
    groupDiv.className = 'cities-popup__town';

    const abbreviationSpan = document.createElement('span');
    abbreviationSpan.className = 'cities-popup__town-abbreviation';
    abbreviationSpan.textContent = letter;

    const townsList = document.createElement('ul');
    townsList.className = 'cities-popup__town-items';

    Object.keys(towns).sort().forEach(cityName => {
        const cityItem = document.createElement('li');
        cityItem.className = 'cities-popup__town-items__li';
        cityItem.textContent = cityName;

        // Добавляем data-атрибуты
        cityItem.dataset.country = country;
        cityItem.dataset.city = cityName;
        cityItem.dataset.coordinates = JSON.stringify(towns[cityName].coordinationPoint);
        cityItem.dataset.genitiveName = towns[cityName].genitiveName || cityName;

        // Выделяем выбранный город
        if (country === selectedCountry && cityName === selectedCity) {
            cityItem.classList.add('color-gold');
        }

        townsList.appendChild(cityItem);
    });

    groupDiv.appendChild(abbreviationSpan);
    groupDiv.appendChild(townsList);

    return groupDiv;
}

// Инициализация табов в модалке
function initializeModalTabs(modalElement) {
    const tabs = modalElement.querySelectorAll('.cities-popup__header-tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const country = tab.dataset.town;
            switchTabInModal(modalElement, country);
        });
    });
}

// Переключение вкладок в модалке
function switchTabInModal(modalElement, country) {
    // Обновляем активный таб
    modalElement.querySelectorAll('.cities-popup__header-tab').forEach(tab => {
        tab.classList.toggle('cities-popup__header-tab-active', tab.dataset.town === country);
    });

    // Показываем нужную страну
    modalElement.querySelectorAll('.cities-popup__towns').forEach(container => {
        container.style.display = container.id === `cities-${country}` ? 'flex' : 'none';
    });
}

// Настройка обработчиков клика на города в модалке
function setupModalCityClickHandlers(modalElement) {
    modalElement.addEventListener('click', (e) => {
        const cityItem = e.target.closest('.cities-popup__town-items__li');
        if (cityItem) {
            const country = cityItem.dataset.country;
            const cityName = cityItem.dataset.city;
            const coordinates = JSON.parse(cityItem.dataset.coordinates);
            const genitiveName = cityItem.dataset.genitiveName;

            const cityData = {
                coordinationPoint: coordinates,
                genitiveName: genitiveName
            };

            // Выбираем город
            selectCity(country, cityName, cityData);

            // Закрываем модалку
            modalElement.style.display = 'none';
        }
    });
}

// Инициализация модалки на карте (вторая модалка)
export function initializeMapCitiesModal(townsData) {
    initializeCityData(townsData);

    const popup = document.querySelector('.cities-popup');
    const openButton = document.getElementById('open-cities-popup');
    const closeButton = document.getElementById('cities-popup-close');

    if (!popup) return;

    // Скрываем по умолчанию
    popup.style.display = 'none';

    // Заполняем данными
    populateCitiesModal(popup, townsData);

    // Обработчик открытия
    if (openButton) {
        openButton.addEventListener('click', () => {
            popup.style.display = 'flex';
            switchTabInModal(popup, selectedCountry);
        });
    }

    // Обработчик закрытия
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            popup.style.display = 'none';
        });
    }

    // Обработчик клика на города
    setupModalCityClickHandlers(popup);

    // Инициализируем обработчики табов
    initializeModalTabs(popup);
}

// Экспортируем глобальные функции
window.selectCity = selectCity;
window.updateCityDisplay = updateCityDisplay;
