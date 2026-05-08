const themeKey = 'theme-preference';
const html = document.documentElement;
const themeToggle = document.querySelector('#themeToggle');

const setThemeLabel = (theme) => {
    if (theme === 'system') {
        themeToggle.textContent = 'Tema sistema';
        return;
    }
    themeToggle.textContent = theme === 'dark' ? 'Modo claro' : 'Modo oscuro';
};

const applyTheme = (theme) => {
    html.dataset.theme = theme;
    setThemeLabel(theme);
};

const getStoredTheme = () => localStorage.getItem(themeKey);
const saveTheme = (theme) => localStorage.setItem(themeKey, theme);
const clearTheme = () => localStorage.removeItem(themeKey);

const toggleTheme = () => {
    const current = html.dataset.theme || 'system';
    const next = current === 'system' ? 'dark' : current === 'dark' ? 'light' : 'system';
    saveTheme(next);
    applyTheme(next);
};

const initTheme = () => {
    const stored = getStoredTheme();
    if (stored) {
        applyTheme(stored);
        return;
    }
    applyTheme('system');
};

window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    themeToggle.addEventListener('click', toggleTheme);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', () => {
        if (!getStoredTheme()) {
            applyTheme('system');
        }
    });
});
