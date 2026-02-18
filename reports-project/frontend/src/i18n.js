import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: { translation: { welcome: "Welcome", upload: "Upload", logout: "Logout" } },
  hi: { translation: { welcome: "स्वागत है", upload: "अपलोड", logout: "लॉग आउट" } },
  pa: { translation: { welcome: "ਸਵਾਗਤ ਹੈ", upload: "ਅੱਪਲੋਡ ਕਰੋ", logout: "ਲਾਗ ਆਉਟ" } },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
