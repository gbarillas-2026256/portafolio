import { createContext, useContext, useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const AppContext = createContext(null);

const VALID_THEMES = ['hybrid', 'pro', 'nerv'];
const VALID_LANGS = ['es', 'en'];

function readStorage(key, allowed, fallback) {
  try {
    const val = localStorage.getItem(key);
    return allowed.includes(val) ? val : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [theme, setThemeState] = useState(() =>
    readStorage('gb_portfolio_theme', VALID_THEMES, 'hybrid')
  );
  const [lang, setLangState] = useState(() =>
    readStorage('gb_portfolio_lang', VALID_LANGS, 'es')
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        theme === 'pro' ? '#F1F5F9' : theme === 'nerv' ? '#060709' : '#0B1120'
      );
    }
    try {
      localStorage.setItem('gb_portfolio_theme', theme);
    } catch {
      /* ignore storage errors */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    document.title = PORTFOLIO_DATA[lang].metaTitle;
    try {
      localStorage.setItem('gb_portfolio_lang', lang);
    } catch {
      /* ignore storage errors */
    }
  }, [lang]);

  const setTheme = (next) => {
    if (VALID_THEMES.includes(next)) setThemeState(next);
  };

  const cycleTheme = () => {
    const idx = VALID_THEMES.indexOf(theme);
    setThemeState(VALID_THEMES[(idx + 1) % VALID_THEMES.length]);
  };

  const setLang = (next) => {
    if (VALID_LANGS.includes(next)) setLangState(next);
  };

  const toggleLang = () => setLangState((prev) => (prev === 'es' ? 'en' : 'es'));

  const t = PORTFOLIO_DATA[lang];

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        cycleTheme,
        lang,
        setLang,
        toggleLang,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de AppProvider');
  return ctx;
}
