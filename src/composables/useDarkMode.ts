import { onMounted, ref, watch } from "vue";

const isDark = ref(false);

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
}

export function useDarkMode() {
  onMounted(() => {
    const stored = localStorage.getItem("theme");
    if (stored) {
      isDark.value = stored === "dark";
    } else {
      isDark.value = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    applyTheme(isDark.value);
  });

  watch(isDark, (val) => {
    applyTheme(val);
  });

  function toggle() {
    isDark.value = !isDark.value;
  }

  return { isDark, toggle };
}
