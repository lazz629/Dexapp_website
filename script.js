document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const navbar = document.getElementById('navbar');
    const heroCurtain = document.getElementById('hero');
    const heroCenter = document.getElementById('heroCenter');
    const curtainIcons = document.querySelectorAll('.curtain-icon');
    const siteWrapper = document.getElementById('siteWrapper');

    const burgerBtn = document.getElementById('burgerBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const langRuBtn = document.getElementById('langRuBtn');
    const langEnBtn = document.getElementById('langEnBtn');
    const themeBtn = document.getElementById('themeBtn');
    const themeIcon = document.getElementById('themeIcon');

    let curtainProgress = 0;
    let targetProgress = 0;
    let isUnlocked = false;
    let touchStartY = 0;
    let currentLang = 'ru';
    let isLightTheme = false;

    // Переключение светлой и темной темы
    function applyTheme(light) {
        isLightTheme = light;
        body.classList.toggle('theme-light', light);
        body.classList.toggle('theme-dark', !light);
        themeIcon.textContent = light ? '☾' : '☀';
    }

    themeBtn.addEventListener('click', () => {
        applyTheme(!isLightTheme);
    });

    // Словари локализации RU / EN
    const translations = {
        ru: {
            page_title: 'Dexapp — Одно приложение для всех ваших повседневных задач',
            nav_about: 'О приложении',
            nav_download: 'Скачать',
            nav_support: 'Поддержка',
            hero_title: 'Одно приложение для всех ваших повседневных задач',
            hero_subtitle: 'Тренировки, водный баланс и режим сна в единой системе дисциплины с <span class="brand-highlight">Dexapp</span>',
            scroll_hint: 'Листайте вниз',
            sport_badge: 'Спорт и тренировки',
            sport_title: 'Следите за спортом',
            sport_desc: 'Добавляйте упражнения, которые должны сегодня делать, пишите свое расписание на неделю и не пропускайте тренировки!',
            phone_week_plan: 'План недели',
            phone_today_workout: 'Тренировка дня',
            water_badge: 'Водный баланс',
            water_title: 'Контроль водного баланса каждый день',
            water_desc: 'Посчитайте свою дневную норму воды и смотрите сколько вам нужно еще выпить! Доступен график воды и быстрые функции!',
            phone_water_chart: 'График воды',
            phone_water_goal: 'Норма дня',
            sleep_badge: 'Восстановление',
            sleep_title: 'Правильный сон — успех!',
            sleep_desc: 'Записывайте каждый день сколько вы поспали и следите за своим недельным дефицитом!',
            phone_sleep_report: 'Недельный отчёт',
            phone_sleep_tracker: 'Трекер сна',
            download_heading: 'Начните пользоваться приложением и заметите изменения уже через 7 дней!',
            tab_android: 'Андроид',
            tab_ios: 'iOS',
            tab_windows: 'Windows',
            tab_macos: 'MacOS',
            download_unavailable: 'Приложение пока недоступно',
            download_btn: 'Перейти на сайт',
            support_heading: 'Нашли ошибку или у вас есть вопрос? Напишите нам!',
            support_placeholder: 'Опишите вашу проблему...',
            support_submit: 'Отправить',
            support_sent: 'Спасибо! Ваше сообщение отправлено команде поддержки.'
        },
        en: {
            page_title: 'Dexapp — One app for all your daily tasks',
            nav_about: 'About',
            nav_download: 'Download',
            nav_support: 'Support',
            hero_title: 'One app for all your daily tasks',
            hero_subtitle: 'Workouts, hydration, and sleep schedule in one discipline system with <span class="brand-highlight">Dexapp</span>',
            scroll_hint: 'Scroll down',
            sport_badge: 'Sport & Workouts',
            sport_title: 'Track your sport',
            sport_desc: 'Add exercises you need to do today, write your weekly schedule, and never miss a workout!',
            phone_week_plan: 'Weekly plan',
            phone_today_workout: 'Today’s workout',
            water_badge: 'Hydration',
            water_title: 'Daily water balance control',
            water_desc: 'Calculate your daily water goal and see how much you still need to drink! Water chart and quick actions included!',
            phone_water_chart: 'Water chart',
            phone_water_goal: 'Daily goal',
            sleep_badge: 'Recovery',
            sleep_title: 'Good sleep — success!',
            sleep_desc: 'Log how much you slept every day and track your weekly sleep debt!',
            phone_sleep_report: 'Weekly report',
            phone_sleep_tracker: 'Sleep tracker',
            download_heading: 'Start using the app and notice changes in just 7 days!',
            tab_android: 'Android',
            tab_ios: 'iOS',
            tab_windows: 'Windows',
            tab_macos: 'MacOS',
            download_unavailable: 'The app is not available yet',
            download_btn: 'Go to website',
            support_heading: 'Found a bug or have a question? Write to us!',
            support_placeholder: 'Describe your issue...',
            support_submit: 'Send',
            support_sent: 'Thank you! Your message has been sent to support.'
        }
    };

    function applyLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        const dict = translations[lang];
        document.title = dict.page_title;

        // Подсвечиваем текущий активный язык
        langRuBtn.classList.toggle('active', lang === 'ru');
        langEnBtn.classList.toggle('active', lang === 'en');

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder;
            if (dict[key] !== undefined) {
                el.placeholder = dict[key];
            }
        });
    }

    langRuBtn.addEventListener('click', () => applyLanguage('ru'));
    langEnBtn.addEventListener('click', () => applyLanguage('en'));

    // Бургер-меню
    function closeDrawer() {
        navbar.classList.remove('drawer-open');
        burgerBtn.classList.remove('active');
        mobileDrawer.classList.remove('open');
        burgerBtn.setAttribute('aria-expanded', 'false');
    }

    burgerBtn.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        navbar.classList.toggle('drawer-open', isOpen);
        burgerBtn.classList.toggle('active', isOpen);
        burgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Плавное появление текстовых блоков
    const revealElements = document.querySelectorAll('.reveal-text');

    function showElement(el) {
        el.classList.add('is-visible');
    }

    function checkVisibleTexts() {
        if (!isUnlocked) return;

        const triggerBottom = window.innerHeight * 0.94;
        revealElements.forEach(el => {
            if (el.classList.contains('is-visible')) return;
            const rect = el.getBoundingClientRect();
            if (rect.top <= triggerBottom) {
                showElement(el);
            }
        });
    }

    const textObserver = new IntersectionObserver((entries) => {
        if (!isUnlocked) return;
        entries.forEach(entry => {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
                showElement(entry.target);
            }
        });
    }, {
        threshold: 0.01,
        rootMargin: '0px 0px 60px 0px'
    });

    revealElements.forEach(el => textObserver.observe(el));

    window.addEventListener('scroll', checkVisibleTexts, { passive: true });
    window.addEventListener('resize', checkVisibleTexts, { passive: true });

    // Анимация раздвигающихся кулис на главном экране
    function renderCurtain() {
        curtainProgress += (targetProgress - curtainProgress) * 0.14;

        if (Math.abs(targetProgress - curtainProgress) < 0.001) {
            curtainProgress = targetProgress;
        }

        const p = curtainProgress;

        curtainIcons.forEach(icon => {
            const dirX = parseFloat(icon.dataset.x) || 0;
            const dirY = parseFloat(icon.dataset.y) || 0;

            const moveX = dirX * p * (window.innerWidth * 0.52);
            const moveY = dirY * p * (window.innerHeight * 0.44);
            const scale = 1 + p * 0.65;
            const opacity = 1 - Math.pow(p, 1.8);

            icon.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(${scale})`;
            icon.style.opacity = Math.max(0, opacity);
        });

        heroCenter.style.transform = `scale(${1 + p * 0.15})`;
        heroCenter.style.opacity = Math.max(0, 1 - p * 1.45);

        const curtainOpacity = 1 - Math.max(0, (p - 0.35) / 0.65);
        heroCurtain.style.opacity = Math.max(0, curtainOpacity);

        const siteScale = 0.94 + p * 0.06;
        siteWrapper.style.opacity = Math.min(1, p * 1.25);
        siteWrapper.style.transform = `scale(${siteScale})`;

        if (p >= 0.99 && !isUnlocked) {
            isUnlocked = true;
            body.classList.remove('curtain-locked');
            siteWrapper.classList.add('unlocked');
            heroCurtain.classList.add('hidden');
            requestAnimationFrame(() => {
                checkVisibleTexts();
                setTimeout(checkVisibleTexts, 120);
            });
        } else if (p < 0.99 && isUnlocked) {
            isUnlocked = false;
            body.classList.add('curtain-locked');
            siteWrapper.classList.remove('unlocked');
            heroCurtain.classList.remove('hidden');
        }

        requestAnimationFrame(renderCurtain);
    }

    requestAnimationFrame(renderCurtain);

    // Колесико мыши
    window.addEventListener('wheel', (e) => {
        if (!isUnlocked) {
            e.preventDefault();
            targetProgress += e.deltaY * 0.0012;
            targetProgress = Math.max(0, Math.min(1, targetProgress));
        } else if (window.scrollY <= 0 && e.deltaY < 0) {
            e.preventDefault();
            targetProgress = 0.95;
            isUnlocked = false;
            body.classList.add('curtain-locked');
            siteWrapper.classList.remove('unlocked');
            heroCurtain.classList.remove('hidden');
        }
    }, { passive: false });

    // Свайпы
    window.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
        const touchY = e.touches[0].clientY;
        const deltaY = touchStartY - touchY;
        touchStartY = touchY;

        if (!isUnlocked) {
            targetProgress += deltaY * 0.003;
            targetProgress = Math.max(0, Math.min(1, targetProgress));
        } else if (window.scrollY <= 0 && deltaY < -5) {
            targetProgress = 0.95;
            isUnlocked = false;
            body.classList.add('curtain-locked');
            siteWrapper.classList.remove('unlocked');
            heroCurtain.classList.remove('hidden');
        }
    }, { passive: true });

    // Навигация из шапки и мобильного меню
    document.querySelectorAll('.navbar a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            closeDrawer();

            const targetId = link.dataset.target;

            if (targetId === 'hero') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setTimeout(() => {
                    targetProgress = 0;
                }, 150);
                return;
            }

            targetProgress = 1;
            curtainProgress = 1;
            isUnlocked = true;
            body.classList.remove('curtain-locked');
            siteWrapper.classList.add('unlocked');
            heroCurtain.classList.add('hidden');
            siteWrapper.style.opacity = '1';
            siteWrapper.style.transform = 'scale(1)';

            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
                setTimeout(checkVisibleTexts, 200);
                setTimeout(checkVisibleTexts, 550);
            }
        });
    });

    // Переключатели платформ
    const tabButtons = document.querySelectorAll('.tab-btn');
    const platformBadge = document.getElementById('platformBadge');
    const downloadCard = document.querySelector('.download-card');

    const platformNames = {
        android: 'Android',
        ios: 'iOS',
        windows: 'Windows',
        macos: 'MacOS'
    };

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const key = btn.dataset.platform;
            downloadCard.style.opacity = '0.55';
            downloadCard.style.transform = 'scale(0.98)';

            setTimeout(() => {
                platformBadge.textContent = platformNames[key] || btn.textContent;
                downloadCard.style.opacity = '1';
                downloadCard.style.transform = 'scale(1)';
            }, 140);
        });
    });

    // Форма поддержки
    const supportForm = document.getElementById('supportForm');
    const problemInput = document.getElementById('problemInput');
    const formFeedback = document.getElementById('formFeedback');

    supportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!problemInput.value.trim()) return;

        formFeedback.textContent = translations[currentLang].support_sent;
        problemInput.value = '';

        setTimeout(() => {
            formFeedback.textContent = '';
        }, 5000);
    });
});