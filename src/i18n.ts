import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import resources from './locales/locales';

const timesAndMovementsInstance = i18n.createInstance();
timesAndMovementsInstance
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    // debug: true,
    interpolation: {
      escapeValue: false,
    },
    nsSeparator: '.',
    keySeparator: false,
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    resources,
  });

export default timesAndMovementsInstance;

