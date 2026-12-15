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
    let currentPlatform = 'web';

    // Переключение светлой и тёмной темы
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
            page_title: 'Dexapp 2.0 — Операционная система дисциплины',
            nav_about: 'О приложении',
            nav_download: 'Открыть',
            nav_support: 'Поддержка',
            hero_badge: 'DEXAPP 2.0 · PWA',
            hero_title: 'Операционная система дисциплины с результатом за 7 дней',
            hero_subtitle: 'Календарь и хронометраж, зал, вода, сон и тело, финансы, аналитика корреляций и <span class="brand-highlight">DEX AI</span> в одном приложении.',
            hero_cta: 'Открыть Dexapp',
            scroll_hint: 'Листайте вниз',

            cal_badge: 'Календарь и фокус',
            cal_title: 'Таймлайн дня, хронометраж и план vs факт',
            cal_desc: 'Планируйте блоки и задачи дня, запускайте таймер фокуса для работы, обучения, спорта или личных дел и смотрите отчёт «Куда ушла неделя» с разбором план vs факт.',
            cal_item_1: 'Блоки расписания со временем начала и длительностью в минутах',
            cal_item_2: 'Хронометраж с категориями и журналом сессий фокуса',
            cal_item_3: 'Недельный график часов и сверка плана с фактом',
            phone_cal_report: 'Куда ушла неделя · План vs Факт',
            phone_cal_timer: 'Таймлайн и фокус-сессии',

            gym_badge: 'Здоровье · Зал и тело',
            gym_title: 'Сплиты, рекорды PR, таймер отдыха и замеры тела',
            gym_desc: 'Ведите активную тренировку с подходами, повторами, весом, RPE (1–10) и заметками по технике. Используйте шаблоны сплитов, таймер отдыха (60s / 90s), график тоннажа, рекорды PR и трекер замеров тела.',
            gym_item_1: 'Streak тренировок, недельный тоннаж и минуты в зале',
            gym_item_2: 'Библиотека упражнений, шаблоны сплитов и график прогресса',
            gym_item_3: 'Замеры (вес, грудь, талия, бёдра) и этапы «До / Промежуточный / После»',
            phone_health_split: 'PPL / Full Body / Upper-Lower',
            phone_health_gym: 'Тренировка · PR · RPE',

            ws_badge: 'Водный баланс и сон',
            ws_title: 'Расчёт нормы воды, долг сна и калькулятор циклов',
            ws_desc: 'Рассчитывайте норму воды по весу, активности и климату, добавляйте объём кнопками +100 / +250 / +500 мл, а в блоке сна отслеживайте средний сон, долг сна, регулярность, качество (1–5), глубокую фазу и факторы.',
            ws_item_1: 'Вода: прогресс дня, график за 7 дней и журнал записей',
            ws_item_2: 'Сон: расчёт нормы по возрасту, активности и стрессу + подбор отбоя',
            ws_item_3: 'Учёт времени отбоя и подъёма, фаз и факторов влияния',
            phone_sleep_metrics: 'Долг сна и фазы',
            phone_water_quick: '+100 / +250 / +500 мл',

            fin_ai_badge: 'Финансы, аналитика и DEX AI',
            fin_ai_title: 'Бюджет, корреляции привычек, ретроспектива и ИИ-коуч',
            fin_ai_desc: 'Контролируйте баланс месяца (Доход − Расход), кольцо бюджета, счета, переводы, цели-копилки и регулярные платежи. Смотрите связи «Сон ↔ Спорт ↔ Траты», ретроспективу недели, «Личный год в цифрах» и общайтесь с DEX AI.',
            fin_ai_1: 'Мультивалютность (RUB / USD / EUR), фильтры операций и поиск',
            fin_ai_2: 'Аналитика за день, неделю и месяц + автовопросы ретроспективы',
            fin_ai_3: 'Чат DEX AI и мягкие подсказки без спама + светлая/тёмная тема',
            phone_analytics_corr: 'Корреляции и DEX AI',
            phone_fin_overview: 'Баланс, счета и цели',

            download_heading: 'Начните пользоваться Dexapp 2.0 и заметьте изменения уже через 7 дней!',
            tab_web: 'Веб / PWA',
            tab_android: 'Андроид',
            tab_ios: 'iOS',
            tab_windows: 'Windows',
            tab_macos: 'MacOS',
            download_web_ready: 'Приложение доступно по ссылке на GitHub Pages — откройте в браузере или установите на экран устройства.',
            download_mobile_pwa: 'Можно открыть веб-версию Dexapp на смартфоне и добавить на главный экран как PWA.',
            download_desktop_pwa: 'Откройте веб-приложение Dexapp в браузере на компьютере для быстрого доступа.',
            download_btn: 'Перейти в Dexapp',

            support_heading: 'Нашли ошибку или у вас есть вопрос? Напишите нам!',
            support_placeholder: 'Опишите вашу проблему...',
            support_submit: 'Отправить',
            support_sent: 'Спасибо! Ваше сообщение отправлено команде поддержки.'
        },
        en: {
            page_title: 'Dexapp 2.0 — Personal Discipline OS',
            nav_about: 'About',
            nav_download: 'Open',
            nav_support: 'Support',
            hero_badge: 'DEXAPP 2.0 · PWA',
            hero_title: 'Your personal discipline OS with results in 7 days',
            hero_subtitle: 'Calendar and focus timer, gym, water, sleep and body, finances, correlation analytics, and <span class="brand-highlight">DEX AI</span> in one place.',
            hero_cta: 'Open Dexapp',
            scroll_hint: 'Scroll down',

            cal_badge: 'Calendar & Focus',
            cal_title: 'Day timeline, focus timer, and plan vs actual',
            cal_desc: 'Plan daily blocks and tasks, run a focus timer for work, study, sport, or personal tasks, and review your weekly time breakdown with plan vs actual.',
            cal_item_1: 'Schedule blocks with start time and duration in minutes',
            cal_item_2: 'Focus chronometer with categories and session log',
            cal_item_3: 'Weekly hours chart and plan vs actual comparison',
            phone_cal_report: 'Weekly Time · Plan vs Actual',
            phone_cal_timer: 'Timeline & Focus Sessions',

            gym_badge: 'Health · Gym & Body',
            gym_title: 'Splits, PR records, rest timer, and body tracking',
            gym_desc: 'Log active workouts with sets, reps, weight, RPE (1–10), and form notes. Use split templates, a rest timer (60s / 90s), volume chart, PRs, and body measurements.',
            gym_item_1: 'Workout streak, weekly volume, and gym minutes',
            gym_item_2: 'Exercise library, split templates, and progress chart',
            gym_item_3: 'Measurements (weight, chest, waist, hips) & Before / Progress / After stages',
            phone_health_split: 'PPL / Full Body / Upper-Lower',
            phone_health_gym: 'Workout · PR · RPE',

            ws_badge: 'Hydration & Sleep',
            ws_title: 'Water target, sleep debt, and bedtime cycle calculator',
            ws_desc: 'Calculate your daily water target by weight, activity, and climate, log intake via +100 / +250 / +500 ml buttons, and track average sleep, sleep debt, regularity, quality (1–5), deep sleep %, and factors.',
            ws_item_1: 'Water: daily progress, 7-day chart, and intake log',
            ws_item_2: 'Sleep: target by age, activity & stress + bedtime calculator',
            ws_item_3: 'Bedtime & wake tracking, sleep stages, and influencing factors',
            phone_sleep_metrics: 'Sleep Debt & Stages',
            phone_water_quick: '+100 / +250 / +500 ml',

            fin_ai_badge: 'Finances, Analytics & DEX AI',
            fin_ai_title: 'Budget, habit correlations, retrospectives, and AI coach',
            fin_ai_desc: 'Track monthly balance (Income − Expense), budget ring, accounts, transfers, savings goals, and recurring bills. Explore Sleep ↔ Sport ↔ Spending correlations, weekly retrospectives, Year in Numbers, and DEX AI.',
            fin_ai_1: 'Multi-currency (RUB / USD / EUR), transaction filters & search',
            fin_ai_2: 'Day, week & month analytics + generated retrospective questions',
            fin_ai_3: 'DEX AI chat & gentle non-spam nudges + light/dark theme',
            phone_analytics_corr: 'Correlations & DEX AI',
            phone_fin_overview: 'Balance, Accounts & Goals',

            download_heading: 'Start using Dexapp 2.0 and notice changes in just 7 days!',
            tab_web: 'Web / PWA',
            tab_android: 'Android',
            tab_ios: 'iOS',
            tab_windows: 'Windows',
            tab_macos: 'MacOS',
            download_web_ready: 'Live on GitHub Pages — open in your browser or install to your home screen.',
            download_mobile_pwa: 'Open the Dexapp web app on your phone and add it to your home screen as a PWA.',
            download_desktop_pwa: 'Open the Dexapp web app in your desktop browser for instant access.',
            download_btn: 'Open Dexapp',

            support_heading: 'Found a bug or have a question? Write to us!',
            support_placeholder: 'Describe your issue...',
            support_submit: 'Send',
            support_sent: 'Thank you! Your message has been sent to support.'
        }
    };

    const platformMeta = {
        web: { badge: 'Web / PWA', statusKey: 'download_web_ready' },
        android: { badge: 'Android (PWA)', statusKey: 'download_mobile_pwa' },
        ios: { badge: 'iOS (PWA)', statusKey: 'download_mobile_pwa' },
        windows: { badge: 'Windows', statusKey: 'download_desktop_pwa' },
        macos: { badge: 'MacOS', statusKey: 'download_desktop_pwa' }
    };

    function updatePlatformCard() {
        const dict = translations[currentLang];
        const meta = platformMeta[currentPlatform] || platformMeta.web;
        document.getElementById('platformBadge').textContent = meta.badge;
        document.getElementById('platformStatusText').textContent = dict[meta.statusKey];
    }

    function applyLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        const dict = translations[lang];
        document.title = dict.page_title;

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

        updatePlatformCard();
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

    // Колёсико мыши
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
    document.querySelectorAll('.navbar a[data-target]').forEach(link => {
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
    const downloadCard = document.querySelector('.download-card');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentPlatform = btn.dataset.platform;
            downloadCard.style.opacity = '0.55';
            downloadCard.style.transform = 'scale(0.98)';

            setTimeout(() => {
                updatePlatformCard();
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
