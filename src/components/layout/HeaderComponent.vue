<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import { IconDownload, IconSun, IconMoon } from "@tabler/icons-vue";
import AnimatedLogo from "@/components/layout/AnimatedLogo.vue";
import { useDarkMode } from "@/composables/useDarkMode";
import { useLocale } from "@/composables/useLocale";

const router = useRouter();
const { isDark, toggle: toggleDark } = useDarkMode();
const { locale, toggle: toggleLocale } = useLocale();
const menuOpen = ref(false);
const scrolled = ref(false);

function onScroll() {
  scrolled.value = window.scrollY > 30;
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function closeMenu() {
  menuOpen.value = false;
}

function scrollToId(id: string, retries = 30) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else if (retries > 0) {
    setTimeout(() => scrollToId(id, retries - 1), 50);
  }
}

async function goToProjects() {
  closeMenu();
  if (router.currentRoute.value.name !== "Home") {
    await router.push({ name: "Home" });
  }
  setTimeout(() => scrollToId("projects"), 50);
}

async function goToHome(e?: MouseEvent) {
  closeMenu();
  if (router.currentRoute.value.name !== "Home") {
    e?.preventDefault();
    await router.push({ name: "Home" });
  } else {
    e?.preventDefault();
  }
  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 100);
}

function onEscape(e: KeyboardEvent) {
  if (e.key === "Escape" && menuOpen.value) closeMenu();
}

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? "hidden" : "";
});

onMounted(() => {
  document.addEventListener("keydown", onEscape);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", onEscape);
  window.removeEventListener("scroll", onScroll);
  document.body.style.overflow = "";
});
</script>

<template>
  <header
    class="fixed top-0 left-0 z-30 w-full transition-all duration-500"
    :class="
      scrolled
        ? 'bg-background-100/70 shadow-[0_1px_0_0_rgba(0,0,0,0.05)] backdrop-blur-xl backdrop-saturate-150'
        : 'bg-transparent'
    "
  >
    <div class="page-container flex h-[70px] flex-row items-center">
      <div class="flex h-[4vh] w-full items-center">
        <a href="/" aria-label="Nathan LEMALE — Home" @click="goToHome">
          <AnimatedLogo class="h-[4vh] w-auto text-black dark:text-white" />
        </a>
      </div>

      <button
        class="flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center justify-center p-2 md:hidden"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        :aria-expanded="menuOpen"
        aria-controls="primary-nav"
        @click="toggleMenu"
      >
        <span
          class="bg-text-primary block h-[3px] w-6 rounded transition-all duration-300"
          :class="menuOpen ? 'translate-y-[7px] rotate-45' : 'mb-1'"
        />
        <span
          class="bg-text-primary block h-[3px] w-6 rounded transition-all duration-300"
          :class="menuOpen ? 'opacity-0' : 'mb-1'"
        />
        <span
          class="bg-text-primary block h-[3px] w-6 rounded transition-all duration-300"
          :class="menuOpen ? '-translate-y-[7px] -rotate-45' : ''"
        />
      </button>

      <div v-if="menuOpen" class="fixed inset-0 z-40 bg-black/30 md:hidden" aria-hidden="true" @click="closeMenu"></div>
      <nav id="primary-nav" aria-label="Main navigation">
        <div
          class="bg-background-200 fixed top-0 right-0 z-50 flex h-full w-72 transform flex-col items-center gap-8 px-8 py-8 shadow-lg transition-transform duration-300 md:static md:w-full md:flex-row md:items-center md:gap-6 md:bg-transparent md:p-0 md:shadow-none"
          :class="[menuOpen ? 'translate-x-0' : 'translate-x-full', 'md:translate-x-0', 'md:flex']"
        >
          <button type="button" class="nav-link cursor-pointer py-2 font-[Montserrat]" @click="goToHome">
            {{ $t("nav.home") }}
          </button>
          <button class="nav-link cursor-pointer py-2 font-[Montserrat]" type="button" @click="goToProjects">
            {{ $t("nav.projects") }}
          </button>
          <router-link class="nav-link py-2" to="/about" @click="closeMenu">{{ $t("nav.about") }}</router-link>
          <a
            class="group inline-flex items-center gap-1 py-2"
            :href="locale === 'fr' ? '/CV_FR_Nathan_LEMALE.pdf' : '/CV_EN_Nathan_LEMALE.pdf'"
            :download="locale === 'fr' ? 'CV Nathan LEMALE FR.pdf' : 'CV Nathan LEMALE EN.pdf'"
          >
            {{ $t("nav.resume") }}
            <IconDownload
              class="transition-transform duration-300 group-hover:translate-y-0.5"
              :size="16"
              stroke-width="2"
            />
          </a>
          <div class="flex items-center gap-1">
            <button
              class="hover:bg-secondary-300/10 cursor-pointer rounded-full p-2 transition-colors duration-300"
              :aria-label="isDark ? $t('theme.light') : $t('theme.dark')"
              type="button"
              @click="toggleDark"
            >
              <IconMoon v-if="!isDark" :size="20" stroke-width="1.5" />
              <IconSun v-else :size="20" stroke-width="1.5" />
            </button>
            <button
              class="hover:bg-secondary-300/10 cursor-pointer rounded-full p-2 text-lg leading-none transition-colors duration-300"
              type="button"
              aria-label="Toggle language"
              @click="toggleLocale"
            >
              <!-- French flag -->
              <!-- UK flag (current: English) -->
              <svg v-if="locale === 'en'" class="h-5 w-8 rounded-sm shadow-sm" viewBox="0 0 5 3">
                <rect width="5" height="3" fill="#012169" />
                <path d="M0,0 L5,3 M5,0 L0,3" stroke="#fff" stroke-width="0.6" />
                <path d="M0,0 L5,3 M5,0 L0,3" stroke="#C8102E" stroke-width="0.35" />
                <path d="M2.5,0 V3 M0,1.5 H5" stroke="#fff" stroke-width="1" />
                <path d="M2.5,0 V3 M0,1.5 H5" stroke="#C8102E" stroke-width="0.6" />
              </svg>
              <!-- French flag (current: French) -->
              <svg v-else class="h-5 w-8 rounded-sm shadow-sm" viewBox="0 0 3 2">
                <rect width="1" height="2" fill="#002395" />
                <rect x="1" width="1" height="2" fill="#fff" />
                <rect x="2" width="1" height="2" fill="#ED2939" />
              </svg>
            </button>
          </div>
          <a
            class="bg-primary-400 hover:bg-primary-400 inline-block transform rounded-3xl px-6 py-2 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95 active:shadow-inner"
            href="mailto:nthn.lemale@gmail.com"
          >
            {{ $t("nav.contact") }}
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>
