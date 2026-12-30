import { createContext, useContext } from 'react';
import { arabic, english } from '@/data/copy';

export type Language = 'en' | 'ar';
export const LanguageContext = createContext<{ language: Language; toggle: () => void } | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('Language provider is missing');
  const rtl = context.language === 'ar';
  return { ...context, rtl, t: rtl ? arabic : english };
}
