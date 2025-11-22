//import IMask from "imask";
//const IMask = require('imask');


let swiperSliderReviews = new Swiper('#swiperSliderReviews', {
    spaceBetween: 20,
    slidesPerView: 2,
    loop: true,
    pagination: {
        type: 'bullets',
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper_custom_button-next',
        prevEl: '.swiper_custom_button-prev',
    },
    breakpoints: {
        320: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 1
        },
        1024: {
            slidesPerView: 2
        },
        1440: {
            slidesPerView: 3
        }
    }

});




let swiperHomeBlogList = new Swiper("#homeBlogList", {
    spaceBetween: 10,
    loop: false,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        type: 'bullets',
    },
    slidesPerView: 1.3,
    breakpoints: {
        768: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
        1440: {
            slidesPerView: 4,
            spaceBetween: 30,
        }
    }
});

let productCardImg = new Swiper("#productCardImg", {
    spaceBetween: 30,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        type: 'fraction',
    },
    slidesPerView: 1,
});

let swiperMainCatalog = new Swiper("#mainCatalog", {
    spaceBetween: 30,
    loop: false,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        type: 'bullets',
    },
    slidesPerView: 1.2,
    breakpoints: {
        400: {
            slidesPerView: 1.3
        },
        660: {
            slidesPerView: 2.5
        },
        940: {
            slidesPerView: 3.5
        }
    }
});


let swiperSliderDocPageAdvantages = new Swiper("#swiperSliderDocPageAdvantages", {
    spaceBetween: 15,
    loop: false,
    slidesPerView: 1.5
});

let programms = new Swiper("#programms", {
    spaceBetween: 10,
    loop: false,
    slidesPerView: 1.3,
});

let swiperSliderDocPageSteps = new Swiper("#swiperSliderDocPageSteps", {
    spaceBetween: 10,
    loop: false,
    slidesPerView: 1.15
});


let swiperSliderAboutUsPageComforta = new Swiper('#swiperSliderAboutUsPageComforta', {
    spaceBetween: 15,
    loop: true,
    slidesPerView: 1.25
});

let swiperAboutUsPageTeam = new Swiper('#swiperAboutUsPageTeam', {
    spaceBetween: 15,
    loop: false,
    slidesPerView: 1.5,
    breakpoints: {
        640: {
            slidesPerView: 1.5
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 15
        },
        1440: {
            slidesPerView: 4,
            spaceBetween: 30
        }
    }
});

let CatalogCategories = new Swiper('#catalog', {
    spaceBetween: 15,
    loop: false,
    slidesPerView: 2.8,
    breakpoints: {
        640: {
            slidesPerView: 4
        },
        768: {
            slidesPerView: 6,
            spaceBetween: 15
        },
        1440: {
            slidesPerView: 8,
            spaceBetween: 15
        }
    }
});

let swiperTextImgList = new Swiper("#textImgList", {
    spaceBetween: 30,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        type: 'bullets',
    },
    slidesPerView: 2,
    breakpoints: {
        768: {
            slidesPerView: 2
        },
        1440: {
            slidesPerView: 3
        }
    }
});

// Инициализация Swiper для "Вы недавно смотрели" будет выполнена после загрузки DOM

// Функция копирования текста в буфер обмена
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        // Fallback для старых браузеров
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            document.body.removeChild(textArea);
            return true;
        } catch (err) {
            console.error('Ошибка при копировании (fallback):', err);
            document.body.removeChild(textArea);
            return false;
        }
    }
}

function showTooltip(tooltip) {
    if (tooltip) {
        tooltip.classList.add('copy-btn__tooltip--show');
        setTimeout(() => {
            tooltip.classList.remove('copy-btn__tooltip--show');
        }, 2000);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Копирование для обычных кнопок .copy-btn
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(button => {
        button.addEventListener('click', async function(e) {
            e.preventDefault();
            const textToCopy = this.getAttribute('data-copy-text');
            const tooltip = this.querySelector('.copy-btn__tooltip');

            if (await copyToClipboard(textToCopy)) {
                showTooltip(tooltip);
            }
        });
    });

    // Копирование для иконок копирования
    const copyIconButtons = document.querySelectorAll('.copy-icon-btn');

    copyIconButtons.forEach(button => {
        button.addEventListener('click', async function(e) {
            e.preventDefault();
            e.stopPropagation();
            const textToCopy = this.getAttribute('data-copy-text');
            const tooltip = this.querySelector('.copy-btn__tooltip');

            if (await copyToClipboard(textToCopy)) {
                showTooltip(tooltip);
            }
        });
    });

    // Копирование всех реквизитов
    const copyAllButtons = document.querySelectorAll('.copy-all-btn');

    copyAllButtons.forEach(button => {
        button.addEventListener('click', async function(e) {
            e.preventDefault();
            e.stopPropagation();

            const container = this.closest('.container');
            const sectionType = this.getAttribute('data-copy-section');

            // Находим список реквизитов по data-section или по ближайшему .requisites-list
            let requisitesList = container.querySelector(`.requisites-list[data-section="${sectionType}"]`);

            if (!requisitesList) {
                // Fallback: ищем ближайший .requisites-list
                requisitesList = container.querySelector('.requisites-list');
            }

            if (!requisitesList) {
                console.error('Не найдена секция с реквизитами');
                return;
            }

            const items = requisitesList.querySelectorAll('.col-12.col-md-4');
            const allTexts = [];

            items.forEach(item => {
                const titleElement = item.querySelector('.requisites-title');
                const textElement = item.querySelector('.requisites-value');

                if (titleElement && textElement) {
                    const title = titleElement.textContent.trim();
                    const text = textElement.textContent.trim();
                    if (title && text) {
                        // Формат: Название Значение (без двоеточия)
                        allTexts.push(`${title} ${text}`);
                    }
                }
            });

            if (allTexts.length === 0) {
                console.error('Не найдены реквизиты для копирования');
                return;
            }

            const fullText = allTexts.join('\n');

            if (await copyToClipboard(fullText)) {
                // Показываем tooltip на кнопке
                const tooltip = this.querySelector('.copy-btn__tooltip');
                if (tooltip) {
                    showTooltip(tooltip);
                }
            }
        });
    });
});


function initSmartPagination(containerSelector = '.pagination') {
    const pagination = document.querySelector(containerSelector);
    if (!pagination) return;

    const pageParam = new URLSearchParams(window.location.search).get('page');
    const pageItems = pagination.querySelectorAll('.page-item');

    const targetPage = pageParam || pageItems[0]?.getAttribute('data-page');

    pageItems.forEach(item => {
        item.classList.toggle('active',
            item.getAttribute('data-page') === targetPage
        );
    });
}
document.addEventListener('DOMContentLoaded', () => initSmartPagination());
$(document).ready(function () {


    const phoneInput =  document.querySelector('#phone');

    if (phoneInput) {
        const mask = IMask(phoneInput, {
            mask: "+{7} (000) 000-00-00",
        });
    }

    if (('.contact-map-container').length > 0) {
        for (let i = 0; i < $('.contact-map-container').length; i++) {
            $('.contact-map-container').eq(i).find('iframe').attr('height', $('.contact-map-container').eq(i).height() + 'px')
        }
    }

    const catalogElementTitles = document.querySelectorAll('.categorie .categorie__title');
    const heightsCatalogElementTitles = Array.from(catalogElementTitles).map(el => el.offsetHeight);
    const maxHeight = Math.max(...heightsCatalogElementTitles);
    catalogElementTitles.forEach(el => el.style.height = `${maxHeight}px`);


    $('.js-select2').each(function() {
        var placeholder = $(this).attr('placeholder') || "";
        $(this).select2({
            dropdownPosition: 'below',
            //dropdownParent: 'body',

            minimumResultsForSearch: Infinity,
            tags: true,
            placeholder: placeholder,
            maximumSelectionLength: 2,
            language: "ru",
            dropdownCssClass: 'form-control', // класс для выпадающего списка
            selectionCssClass: 'form-control',
            //allowClear: true
        });
    });


    // калькулятор
    //Обработчики для ползунков
    const itemCost = document.getElementById('itemCost');

    if (itemCost) {
        itemCost.addEventListener('input', function() {
            document.getElementById('itemCostValue').textContent =
                new Intl.NumberFormat('ru-RU').format(this.value) + ' ₽';
        });
    }


    const initialPayment =  document.getElementById('initialPayment');
    if (initialPayment) {
        initialPayment.addEventListener('input', function() {
            document.getElementById('initialPaymentValue').textContent =
                new Intl.NumberFormat('ru-RU').format(this.value) + ' ₽';
        });
    }


    const leaseTerm = document.getElementById('leaseTerm');

    if (leaseTerm) {
        leaseTerm.addEventListener('input', function() {
            document.getElementById('leaseTermValue').textContent = this.value + ' месяцев';
        });
    }



    //форматирование стоимостей в заголовках ползунков при
    function moneyFormater() {
        const moneyElements = document.querySelectorAll('[data-format="money"]');

        moneyElements.forEach(element => {
            element.textContent = new Intl.NumberFormat('ru-RU').format(Number(element.textContent)) + ' ₽';
        });
    }
    moneyFormater();

    // визуализация стоимости в левой части в форматированном виде
    function ShowEverMonthPaymentDisplay() {
        const hidenInput = document.querySelector('#everMonthPayment');
        const displayInput =  document.querySelector('#everMonthPaymentDisplay');
        if (hidenInput && displayInput) {
            displayInput.innerHTML = new Intl.NumberFormat('ru-RU').format(hidenInput.value) + ' ₽';
        }

    }
    ShowEverMonthPaymentDisplay();

    // события увеличения/уменьшения при клике
    const incrementButton = document.querySelector('#increment');
    if (incrementButton) {
        incrementButton.addEventListener('click', function() {
            this.parentNode.querySelector('input[type=number]').stepUp();
            ShowEverMonthPaymentDisplay();
        });
    }

    const decrementButton = document.querySelector('#decrement');
    if (decrementButton) {
        document.querySelector('#decrement').addEventListener('click', function() {
            this.parentNode.querySelector('input[type=number]').stepDown()
            ShowEverMonthPaymentDisplay();
        });
    }



    // фиксация прогресса в ползунках
    function customRange(inputRange) {
        const value = inputRange.value;
        const min = inputRange.min || 0;
        const max = inputRange.max || 100;
        const percent = ((value - min) / (max - min)) * 100;
        inputRange.style.setProperty('--progress', `${percent}%`);
    }

    const inputRanges = document.querySelectorAll('.custom-range');

    inputRanges.forEach(inputRange => {
            customRange(inputRange);
    });

    inputRanges.forEach(inputRange => {
        inputRange.addEventListener('input', function() {
            customRange(this);
        });
    });


    //начало кастомный выподающий список чекбоксов
    document.querySelectorAll('.custom-dropdown .dropdown-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.stopPropagation();
            // const checkbox = this.querySelector('input[type="checkbox"]');
            // checkbox.checked;
        });
    });

    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector('.dropdown-toggle');
        button.addEventListener('click', () => {

            const menu = dropdown.querySelector('.dropdown-menu');
            console.log(menu);
            if (menu) {
                const buttonHeight = button.offsetHeight;
                menu.style.setProperty('padding-top', `${buttonHeight}px`);
            }
        })
    });

    document.querySelectorAll('.custom-dropdown').forEach(dropdown => {
        const button = dropdown.querySelector('.dropdown-toggle');

        button.addEventListener('show.bs.dropdown', function() {
            dropdown.classList.add('show');
            setDropdownPadding();
        });

        button.addEventListener('hide.bs.dropdown', function() {
            dropdown.classList.remove('show');
        });

        document.querySelectorAll('.custom-dropdown').forEach(dropdown => {
            dropdown.classList.remove('show');
        });
    });

    document.querySelectorAll('.checkAll').forEach(check => {
        check.addEventListener('change', function() {
            const items = document.querySelectorAll('.checkbox-input[data-checkAll="checkAll"]');
            items.forEach(item => {
                item.checked = this.checked;
            });
        });
    });

    //конец кастомный выподающий список чекбоксов
    function isTextTruncated(element) {
        return element.scrollHeight > element.clientHeight;
    }
    const reviewsItems = document.querySelectorAll('.reviews__item');
    if (reviewsItems) {
        reviewsItems.forEach(item => {
            const itemText = item.querySelector('.item__text');
            const btn = item.querySelector('.btn');

            window.addEventListener('load', function() {
                if (!isTextTruncated(itemText)) {
                    btn.style.display = 'none';
                } else {
                    btn.style.display = 'inline-block';
                }
            });

            window.addEventListener('resize', () => {
                if (!isTextTruncated(itemText)) {
                    btn.style.display = 'none';
                } else {
                    btn.style.display = 'inline-block';
                }
            });

            // Сохраняем начальную высоту (свернутое состояние)
            const itemTextHeightStart = itemText.offsetHeight;

            btn.addEventListener('click', function() {
                if (itemText.classList.contains('item__text-close')) {
                    // РАЗВОРАЧИВАЕМ

                    itemText.classList.remove('item__text-close');
                    itemText.classList.add('item__text-open');

                    // Получаем конечную высоту (развернутое состояние)
                    const itemTextHeightEnd = itemText.scrollHeight;

                    // Устанавливаем начальную высоту для анимации
                    itemText.style.height = itemTextHeightStart + 'px';

                    // Запускаем анимацию к конечной высоте
                    requestAnimationFrame(() => {
                        itemText.style.height = itemTextHeightEnd + 'px';
                    });
                    item.querySelector('.reviews__btn').style.transform = 'rotate(180deg)';
                    btn.classList.remove('bg-primary');
                    btn.classList.add('bg-grey');

                } else {
                    // СВОРАЧИВАЕМ
                    // Устанавливаем текущую высоту как начальную для анимации
                    const currentHeight = itemText.offsetHeight;
                    itemText.style.height = currentHeight + 'px';


                    itemText.classList.remove('item__text-open');
                    itemText.classList.add('item__text-close');

                    // Запускаем анимацию к начальной высоте
                    requestAnimationFrame(() => {
                        itemText.style.height = itemTextHeightStart + 'px';
                    });
                    item.querySelector('.reviews__btn').style.transform = 'rotate(0deg)';
                    btn.classList.remove('bg-grey');
                    btn.classList.add('bg-primary');
                }
            });

            // Обработчик завершения анимации
            itemText.addEventListener('transitionend', function() {
                if (itemText.classList.contains('item__text-open')) {
                    // После разворачивания убираем фиксированную высоту
                    itemText.style.height = '';
                }
            });
        });
    }
    //конец раскрывающийся текст Отзывы
});



// Фикс для ширины контейнера выпадающего списка Select2
$(document).on('select2:open', function(e) {
    const selectElement = e.target;
    const parentNode = selectElement.parentElement;
    const select2Element = parentNode.querySelector('.select2-container');
    const selectWidth = $(select2Element).outerWidth();
    $('.select2-container--open').css('max-width', selectWidth + 'px');
});

// Поиск - показ/скрытие результатов
document.addEventListener('DOMContentLoaded', function() {
    // Устанавливаем фокус при клике на иконку поиска в мобильной версии
    const searchIconMobile = document.querySelector('.search-icon-mobile');
    if (searchIconMobile) {
        searchIconMobile.addEventListener('click', function() {
            // Устанавливаем фокус после небольшой задержки, когда модальное окно откроется
            setTimeout(function() {
                const searchInputMobile = document.getElementById('searchInputMobile');
                if (searchInputMobile) {
                    searchInputMobile.focus();
                }
            }, 300);
        });
    }
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    if (searchInput && searchResults) {
        // Показываем окно при вводе любого символа
        searchInput.addEventListener('input', function() {
            if (this.value.length > 0) {
                searchResults.style.display = 'block';
            } else {
                searchResults.style.display = 'none';
            }
        });

        // Скрываем окно при клике вне его
        document.addEventListener('click', function(event) {
            const isClickInside = searchInput.contains(event.target) || searchResults.contains(event.target);
            if (!isClickInside) {
                searchResults.style.display = 'none';
            }
        });

        // Скрываем окно при потере фокуса (опционально, можно убрать если нужно)
        searchInput.addEventListener('blur', function() {
            // Небольшая задержка, чтобы клик по результатам успел сработать
            setTimeout(function() {
                if (!searchResults.contains(document.activeElement)) {
                    searchResults.style.display = 'none';
                }
            }, 200);
        });
    }

    // Мобильный поиск - показ/скрытие результатов
    const searchInputMobile = document.getElementById('searchInputMobile');
    const searchResultsMobile = document.getElementById('searchResultsMobile');

    if (searchInputMobile && searchResultsMobile) {
        // Показываем результаты при вводе любого символа
        searchInputMobile.addEventListener('input', function() {
            if (this.value.length > 0) {
                searchResultsMobile.style.display = 'block';
            } else {
                searchResultsMobile.style.display = 'none';
            }
        });

        // Очищаем результаты при закрытии модального окна
        const searchModal = document.getElementById('searchModal');
        if (searchModal) {
            // Устанавливаем фокус на поле поиска при открытии модального окна
            searchModal.addEventListener('shown.bs.modal', function() {
                // Задержка для гарантии, что модальное окно полностью отрендерено и видимо
                setTimeout(function() {
                    if (searchInputMobile) {
                        searchInputMobile.focus();
                        // Дополнительная попытка установить фокус через requestAnimationFrame
                        requestAnimationFrame(function() {
                            searchInputMobile.focus();
                        });
                    }
                }, 150);
            });

            // Очищаем поле и скрываем результаты при закрытии модального окна
            searchModal.addEventListener('hidden.bs.modal', function() {
                searchInputMobile.value = '';
                searchResultsMobile.style.display = 'none';
            });
        }
    }

    // Выбор города - показ/скрытие окна и фильтрация
    const citySelectorTrigger = document.getElementById('citySelectorTrigger');
    const citySelector = document.getElementById('citySelector');
    const citySearchInput = document.getElementById('citySearchInput');
    const cityList = document.getElementById('cityList');
    const currentCity = document.getElementById('currentCity');

    if (citySelectorTrigger && citySelector) {
        // Показываем окно при клике на триггер
        citySelectorTrigger.addEventListener('click', function(e) {
            // Если клик на поле поиска или внутри блока выбора города - не обрабатываем
            if (citySearchInput && (e.target === citySearchInput || citySearchInput.contains(e.target))) {
                return;
            }

            if (citySelector.contains(e.target)) {
                return;
            }

            e.stopPropagation();
            if (citySelector.style.display === 'none' || !citySelector.style.display) {
                citySelector.style.display = 'block';
                // Устанавливаем фокус на поле поиска
                setTimeout(function() {
                    if (citySearchInput) {
                        citySearchInput.focus();
                    }
                }, 100);
            } else {
                citySelector.style.display = 'none';
            }
        });

        // Выбор города (делегирование событий для динамически загруженных элементов)
        if (cityList) {
            cityList.addEventListener('click', function(e) {
                const cityItem = e.target.closest('.city-item-link');
                if (cityItem) {
                    e.stopPropagation();
                    const selectedCity = cityItem.getAttribute('data-city');
                    if (currentCity) {
                        currentCity.textContent = selectedCity;
                    }
                    citySelector.style.display = 'none';
                    if (citySearchInput) {
                        citySearchInput.value = '';
                        // Сбрасываем фильтрацию
                        const allCityItems = document.querySelectorAll('.city-item-link');
                        const allCityCols = document.querySelectorAll('#cityList .city-selector__col');
                        const noResultsMessage = document.getElementById('cityNoResults');
                        allCityItems.forEach(function(cityItem) {
                            cityItem.style.display = 'block';
                        });
                        allCityCols.forEach(function(cityCol) {
                            cityCol.style.display = 'block';
                            const cityLetter = cityCol.querySelector('.city-selector__letter');
                            if (cityLetter) {
                                cityLetter.style.display = 'block';
                            }
                        });
                        if (noResultsMessage) {
                            noResultsMessage.style.display = 'none';
                        }
                    }
                }
            });
        }

        // Скрываем окно при клике вне его (но не при клике внутри блока)
        document.addEventListener('click', function(event) {
            const isClickOnTrigger = citySelectorTrigger.contains(event.target);
            const isClickInsideSelector = citySelector.contains(event.target);

            // Если клик на триггер - не закрываем (триггер сам управляет открытием/закрытием)
            if (isClickOnTrigger) {
                return;
            }

            // Если клик внутри блока - не закрываем
            if (isClickInsideSelector) {
                return;
            }

            // Если клик вне блока и триггера - закрываем
            citySelector.style.display = 'none';
        });

        // Фильтрация городов при вводе
        if (citySearchInput) {
            citySearchInput.addEventListener('input', function() {
                const searchValue = this.value.toLowerCase().trim();
                const allCityItems = document.querySelectorAll('.city-item-link');
                const allCityCols = document.querySelectorAll('#cityList .city-selector__col');
                const noResultsMessage = document.getElementById('cityNoResults');
                const cityListContainer = document.querySelector('.city-selector__row');

                let visibleCount = 0;

                allCityItems.forEach(function(item) {
                    const cityName = item.getAttribute('data-city').toLowerCase();

                    if (searchValue === '' || cityName.includes(searchValue)) {
                        item.style.display = 'block';
                        visibleCount++;
                    } else {
                        item.style.display = 'none';
                    }
                });

                // Скрываем/показываем колонки с буквами
                allCityCols.forEach(function(col) {
                    const visibleItems = col.querySelectorAll('.city-item-link[style*="block"], .city-item-link:not([style*="none"])');
                    const cityLetter = col.querySelector('.city-selector__letter');

                    // Если все города в колонке скрыты, скрываем всю колонку (включая букву)
                    if (visibleItems.length === 0) {
                        if (searchValue !== '') {
                            col.style.display = 'none';
                        } else {
                            col.style.display = 'block';
                            if (cityLetter) {
                                cityLetter.style.display = 'block';
                            }
                        }
                    } else {
                        // Если есть видимые города, показываем колонку и букву
                        col.style.display = 'block';
                        if (cityLetter) {
                            cityLetter.style.display = 'block';
                        }
                    }
                });

                // Показываем/скрываем сообщение "Города не найдены"
                if (noResultsMessage) {
                    if (visibleCount === 0 && searchValue !== '') {
                        noResultsMessage.style.display = 'block';
                        if (cityListContainer) {
                            cityListContainer.style.display = 'none';
                        }
                    } else {
                        noResultsMessage.style.display = 'none';
                        if (cityListContainer) {
                            cityListContainer.style.display = 'flex';
                        }
                    }
                }
            });
        }
    }
});
