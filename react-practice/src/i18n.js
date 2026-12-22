import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        welcome: "Hello, Focus Bear!",
        description: "Let's build better habits together!"
      }
    },
    es: {
      translation: {
        welcome: "¡Hola, Focus Bear!",
        description: "¡Construyamos mejores hábitos juntos!"
      }
    }
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;