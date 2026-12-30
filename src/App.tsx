import { useLayoutEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageContext, type Language } from './hooks/useLanguage';
import { arabic, english } from './data/copy';
import Index from './pages/Index';

export default function App() {
  const [language, setLanguage] = useState<Language>(() =>
    document.documentElement.lang === 'ar' ? 'ar' : 'en',
  );
  useLayoutEffect(() => {
    const rtl = language === 'ar';
    const copy = rtl ? arabic : english;
    document.documentElement.lang = language;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.title = copy.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.description);
  }, [language]);

  function toggle() {
    const next = language === 'en' ? 'ar' : 'en';
    setLanguage(next);
    try {
      localStorage.setItem('em-language', next);
    } catch {
      /* Keep the in-memory choice if storage is unavailable. */
    }
  }
  return (
    <LanguageContext.Provider value={{ language, toggle }}>
      <MotionConfig reducedMotion="user">
        <Index />
      </MotionConfig>
    </LanguageContext.Provider>
  );
}
