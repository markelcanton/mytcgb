(function () {
    const STORAGE_KEY = 'mytcgb-theme';
    const LOGOS = {
        dark: 'img/logo/expW.png',
        light: 'img/logo/exp.png'
    };

    function getSavedTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'light' || saved === 'dark') return saved;
        } catch (_) {}
        return 'dark';
    }

    function applyHeaderLogo(theme) {
        const headerImg = document.querySelector('header > img');
        if (!headerImg) return;
        const targetSrc = LOGOS[theme] || LOGOS.dark;
        if (headerImg.getAttribute('src') !== targetSrc) {
            headerImg.setAttribute('src', targetSrc);
        }
    }

    function updateToggleButton(theme) {
        const btn = document.getElementById('theme-toggle-btn');
        if (!btn) return;
        const isDark = theme === 'dark';
        btn.setAttribute('aria-pressed', String(!isDark));
        btn.setAttribute('title', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
        btn.innerHTML = isDark
            ? '<span class="theme-icon" aria-hidden="true">☀</span><span class="theme-label">Claro</span>'
            : '<span class="theme-icon" aria-hidden="true">☾</span><span class="theme-label">Oscuro</span>';
    }

    function setTheme(theme) {
        const normalized = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', normalized);
        try {
            localStorage.setItem(STORAGE_KEY, normalized);
        } catch (_) {}
        applyHeaderLogo(normalized);
        updateToggleButton(normalized);
        document.dispatchEvent(new CustomEvent('mytcgb:themechange', { detail: { theme: normalized } }));
    }

    function ensureToggleButton() {
        const nav = document.querySelector('header > nav.nav-buttons');
        if (!nav || document.getElementById('theme-toggle-btn')) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'theme-toggle-btn';
        btn.className = 'theme-toggle-btn';
        btn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') || getSavedTheme();
            setTheme(current === 'dark' ? 'light' : 'dark');
        });
        nav.appendChild(btn);
        updateToggleButton(document.documentElement.getAttribute('data-theme') || getSavedTheme());
    }

    const initialTheme = getSavedTheme();
    document.documentElement.setAttribute('data-theme', initialTheme);

    document.addEventListener('DOMContentLoaded', () => {
        applyHeaderLogo(initialTheme);
        ensureToggleButton();
        updateToggleButton(document.documentElement.getAttribute('data-theme') || initialTheme);
    });

    window.mytcgbTheme = {
        get: () => document.documentElement.getAttribute('data-theme') || getSavedTheme(),
        set: setTheme
    };
})();