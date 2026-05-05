import { i18n } from "@/i18n";
import { computed } from "vue";

type Locale = "en" | "fr";

export function useLocale() {
  const locale = computed({
    get: () => i18n.global.locale.value as Locale,
    set: (val: Locale) => {
      i18n.global.locale.value = val;
      localStorage.setItem("locale", val);
      document.documentElement.lang = val;
    },
  });

  function toggle() {
    locale.value = locale.value === "en" ? "fr" : "en";
  }

  return { locale, toggle };
}
