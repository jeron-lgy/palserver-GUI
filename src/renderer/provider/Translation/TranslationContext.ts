import { createContext } from 'react';
import type { Language } from '../../../../locales';

const TranslationContext = createContext<{
  language: Language;
  setLanguage: (l: Language) => void;
}>({ language: 'en', setLanguage: () => undefined });
export default TranslationContext;
