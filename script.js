// ==========================================================================
// Лабораторная работа № 8. Основы JavaScript. Взаимодействие с DOM и события
// Уровень: Повышенный (Оценка «Отлично»)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initLiveClock();
    initScrollAnimation();
    initHomePageFeatures();
    initAboutPageFeatures();
    initFriendsPageFeatures();
    initHobbiesPageFeatures();
    initGroupPageFeatures();
});

// --------------------------------------------------------------------------
// 1. ПЕРЕКЛЮЧЕНИЕ ТЁМНОЙ И СВЕТЛОЙ ТЕМЫ (сохранение выбора в localStorage)
// --------------------------------------------------------------------------
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (!themeBtn) return;

    const savedTheme = localStorage.getItem('site-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeBtn.textContent = 'Светлая тема';
    } else {
        themeBtn.textContent = 'Тёмная тема';
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        themeBtn.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
        localStorage.setItem('site-theme', isDark ? 'dark' : 'light');
    });
}

// --------------------------------------------------------------------------
// 2. ЦИФРОВЫЕ ЧАСЫ В ПОДВАЛЕ САЙТА (обновление каждую секунду через setInterval)
// --------------------------------------------------------------------------
function initLiveClock() {
    const clockEl = document.getElementById('live-clock');
    if (!clockEl) return;

    function updateClock() {
        const now = new Date();
        clockEl.textContent = 'Текущее время: ' + now.toLocaleTimeString('ru-RU');
    }

    updateClock();
    setInterval(updateClock, 1000);
}

// --------------------------------------------------------------------------
// 3. АНИМАЦИЯ ПРИ СКРОЛЛЕ (Intersection Observer API)
// --------------------------------------------------------------------------
function initScrollAnimation() {
    const targets = document.querySelectorAll('section, article');
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    targets.forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });
}

// --------------------------------------------------------------------------
// 4. ГЛАВНАЯ СТРАНИЦА: Кнопка приветствия + JS-валидация формы обратной связи
// --------------------------------------------------------------------------
function initHomePageFeatures() {
    const greetBtn = document.getElementById('greet-btn');
    if (greetBtn) {
        greetBtn.addEventListener('click', () => {
            alert('Добро пожаловать на персональный сайт Юрия Ташулина (группа ПИЖ-б-о-26-1)!');
        });
    }

    const feedbackForm = document.getElementById('feedback-form');
    if (!feedbackForm) return;

    feedbackForm.setAttribute('novalidate', 'true');

    feedbackForm.addEventListener('submit', (event) => {
        event.preventDefault();
        let isValid = true;

        const nameInput = document.getElementById('fb-name');
        const emailInput = document.getElementById('fb-email');
        const subjectInput = document.getElementById('fb-subject');
        const messageInput = document.getElementById('fb-message');
        const agreeInput = document.getElementById('fb-agree');
        const successBox = document.getElementById('fb-success');

        clearFieldError(nameInput);
        clearFieldError(emailInput);
        clearFieldError(subjectInput);
        clearFieldError(messageInput);
        clearFieldError(agreeInput);
        if (successBox) successBox.textContent = '';

        if (nameInput.value.trim().length < 2) {
            showFieldError(nameInput, 'Введите имя (минимум 2 символа).');
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            showFieldError(emailInput, 'Введите корректный адрес электронной почты.');
            isValid = false;
        }

        if (subjectInput.value.trim() === '') {
            showFieldError(subjectInput, 'Укажите тему сообщения.');
            isValid = false;
        }

        if (messageInput.value.trim().length < 10) {
            showFieldError(messageInput, 'Текст сообщения должен содержать не менее 10 символов.');
            isValid = false;
        }

        if (!agreeInput.checked) {
            showFieldError(agreeInput, 'Необходимо согласие на обработку персональных данных.');
            isValid = false;
        }

        if (isValid && successBox) {
            successBox.textContent = 'Сообщение успешно прошло проверку и отправлено!';
            feedbackForm.reset();
        }
    });
}

function showFieldError(inputEl, message) {
    const errorSpan = document.getElementById(inputEl.id + '-error');
    if (errorSpan) {
        errorSpan.textContent = message;
    }
    inputEl.classList.add('input-error');
}

function clearFieldError(inputEl) {
    const errorSpan = document.getElementById(inputEl.id + '-error');
    if (errorSpan) {
        errorSpan.textContent = '';
    }
    inputEl.classList.remove('input-error');
}

// --------------------------------------------------------------------------
// 5. СТРАНИЦА «ОБО МНЕ»: Кнопка «Показать/скрыть подробности» биографии
// --------------------------------------------------------------------------
function initAboutPageFeatures() {
    const toggleBioBtn = document.getElementById('toggle-bio-btn');
    const bioDetails = document.getElementById('bio-details');
    if (!toggleBioBtn || !bioDetails) return;

    toggleBioBtn.addEventListener('click', () => {
        const isHidden = bioDetails.classList.toggle('hidden-block');
        toggleBioBtn.textContent = isHidden ? 'Показать подробности' : 'Скрыть подробности';
    });
}

// --------------------------------------------------------------------------
// 6. СТРАНИЦА «ДРУЗЬЯ»: Динамическое добавление друга (createElement/appendChild)
// --------------------------------------------------------------------------
function initFriendsPageFeatures() {
    const openAddBtn = document.getElementById('open-add-friend-btn');
    const addBox = document.getElementById('add-friend-box');
    const confirmBtn = document.getElementById('confirm-add-friend-btn');
    const nameInput = document.getElementById('new-friend-name');
    const descInput = document.getElementById('new-friend-desc');
    const friendsList = document.getElementById('friends-list');
    const friendsGrid = document.getElementById('friends-cards-container');

    if (!openAddBtn || !addBox || !confirmBtn) return;

    openAddBtn.addEventListener('click', () => {
        addBox.classList.toggle('hidden-block');
    });

    confirmBtn.addEventListener('click', () => {
        const friendName = nameInput.value.trim();
        const friendDesc = descInput.value.trim() || 'Одногруппник и товарищ по учёбе.';
        if (!friendName) {
            alert('Введите имя друга перед добавлением!');
            return;
        }

        if (friendsList) {
            const li = document.createElement('li');
            const span = document.createElement('span');
            span.className = 'important';
            span.textContent = friendName;
            li.appendChild(span);
            friendsList.appendChild(li);
        }

        if (friendsGrid) {
            const article = document.createElement('article');
            const h3 = document.createElement('h3');
            h3.textContent = friendName;
            const p = document.createElement('p');
            p.textContent = friendDesc;
            article.appendChild(h3);
            article.appendChild(p);
            friendsGrid.appendChild(article);
        }

        nameInput.value = '';
        descInput.value = '';
        addBox.classList.add('hidden-block');
    });
}

// --------------------------------------------------------------------------
// 7. СТРАНИЦА «УВЛЕЧЕНИЯ»: Галерея + Слайдер + To-Do список (localStorage) + Карта
// --------------------------------------------------------------------------
function initHobbiesPageFeatures() {
    const mainImg = document.getElementById('gallery-main-img');
    const captionEl = document.getElementById('gallery-caption');
    const thumbs = document.querySelectorAll('.gallery-thumb');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');

    const slides = [
        { src: 'NCFU.jpg', title: 'Северо-Кавказский федеральный университет' },
        { src: 'group.jpg', title: 'Учебная группа ПИЖ-б-о-26-1' },
        { src: 'friend.jpg', title: 'Команда единомышленников' },
        { src: 'Me.jpg', title: 'Автор персонального сайта' }
    ];
    let currentSlide = 0;

    function renderSlide(index) {
        if (!mainImg) return;
        currentSlide = (index + slides.length) % slides.length;
        mainImg.src = slides[currentSlide].src;
        mainImg.alt = slides[currentSlide].title;
        if (captionEl) captionEl.textContent = slides[currentSlide].title;

        thumbs.forEach((thumb, idx) => {
            thumb.classList.toggle('active-thumb', idx === currentSlide);
        });
    }

    if (mainImg) {
        thumbs.forEach((thumb, idx) => {
            thumb.addEventListener('click', () => renderSlide(idx));
        });
        if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentSlide - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentSlide + 1));
    }

    const todoInput = document.getElementById('todo-input');
    const todoAddBtn = document.getElementById('todo-add-btn');
    const todoList = document.getElementById('todo-list');

    if (todoInput && todoAddBtn && todoList) {
        let tasks = JSON.parse(localStorage.getItem('hobby-todos') || '[]');
        if (tasks.length === 0) {
            tasks = [
                { text: 'Завершить лабораторную работу № 8 по JavaScript', done: false },
                { text: 'Прокатиться на велосипеде в парке', done: true }
            ];
        }

        function saveAndRenderTodos() {
            localStorage.setItem('hobby-todos', JSON.stringify(tasks));
            todoList.innerHTML = '';

            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.className = 'todo-item' + (task.done ? ' todo-done' : '');

                const labelSpan = document.createElement('span');
                labelSpan.textContent = task.text;
                labelSpan.className = 'todo-text';
                labelSpan.addEventListener('click', () => {
                    tasks[index].done = !tasks[index].done;
                    saveAndRenderTodos();
                });

                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.textContent = 'Удалить';
                delBtn.className = 'btn-reset btn-sm';
                delBtn.addEventListener('click', () => {
                    tasks.splice(index, 1);
                    saveAndRenderTodos();
                });

                li.appendChild(labelSpan);
                li.appendChild(delBtn);
                todoList.appendChild(li);
            });
        }

        todoAddBtn.addEventListener('click', () => {
            const text = todoInput.value.trim();
            if (!text) return;
            tasks.push({ text, done: false });
            todoInput.value = '';
            saveAndRenderTodos();
        });

        saveAndRenderTodos();
    }

    const mapArea = document.getElementById('interactive-map');
    const mapMarker = document.getElementById('map-marker');
    const mapCoords = document.getElementById('map-coords');

    if (mapArea && mapMarker && mapCoords) {
        mapArea.addEventListener('click', (event) => {
            const rect = mapArea.getBoundingClientRect();
            const x = Math.round(event.clientX - rect.left);
            const y = Math.round(event.clientY - rect.top);

            mapMarker.style.left = x + 'px';
            mapMarker.style.top = y + 'px';
            mapMarker.classList.remove('hidden-block');
            mapCoords.textContent = `Координаты выбранной точки: X = ${x} px, Y = ${y} px`;
        });
    }
}

// --------------------------------------------------------------------------
// 8. СТРАНИЦА «ГРУППА»: Показать/скрыть расписание + Живой поиск по таблице
// --------------------------------------------------------------------------
function initGroupPageFeatures() {
    const toggleSchedBtn = document.getElementById('toggle-schedule-btn');
    const schedWrapper = document.getElementById('schedule-wrapper');

    if (toggleSchedBtn && schedWrapper) {
        toggleSchedBtn.addEventListener('click', () => {
            const isHidden = schedWrapper.classList.toggle('hidden-block');
            toggleSchedBtn.textContent = isHidden ? 'Показать расписание' : 'Скрыть расписание';
        });
    }

    const searchInput = document.getElementById('schedule-search');
    const scheduleTable = document.getElementById('schedule-table');

    if (searchInput && scheduleTable) {
        const rows = scheduleTable.querySelectorAll('tbody tr');

        searchInput.addEventListener('input', () => {
            const query = searchInput.value.trim().toLowerCase();

            rows.forEach(row => {
                const rowText = row.textContent.toLowerCase();
                row.style.display = rowText.includes(query) ? '' : 'none';
            });
        });
    }
}
