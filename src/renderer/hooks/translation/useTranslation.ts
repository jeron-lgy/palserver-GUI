/* eslint-disable consistent-return */

import LOCALES from '../../../../locales';
import useLanguage from './useLanguage';

const useTranslation = () => {
  const { language } = useLanguage();
  return {
    t: (key: string) =>
      (language && LOCALES[language][key]) || LOCALES.en[key] || key,
    language,
  };
};

export default useTranslation;
