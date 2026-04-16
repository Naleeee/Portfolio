import { createI18n } from "vue-i18n";
import en from "./locales/en.json";
import fr from "./locales/fr.json";

const stored = typeof window !== "undefined" ? localStorage.getItem("locale") : null;
const browserLang = typeof navigator !== "undefined" ? navigator.language.split("-")[0] : "en";

export const i18n = createI18n({
  legacy: false,
  locale: stored || (browserLang === "fr" ? "fr" : "en"),
  fallbackLocale: "en",
  messages: { en, fr },
});
