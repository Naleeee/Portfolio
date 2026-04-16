<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import { IconDownload, IconSun, IconMoon } from "@tabler/icons-vue";
import LogoName from "@/assets/images/LogoName.svg";
import { useDarkMode } from "@/composables/useDarkMode";

const router = useRouter();
const { isDark, toggle: toggleDark } = useDarkMode();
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

async function goToProjects() {
  closeMenu();
  if (router.currentRoute.value.name !== "Home") {
    await router.push({ name: "Home" });
  }
  setTimeout(() => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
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
        <router-link to="/" aria-label="Nathan LEMALE — Home">
          <img :src="LogoName" alt="Nathan LEMALE" />
        </router-link>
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
          <router-link class="nav-link py-2" to="/" @click="closeMenu">Home</router-link>
          <button type="button" class="nav-link cursor-pointer py-2 font-[Montserrat]" @click="goToProjects">
            Projects
          </button>
          <router-link class="nav-link py-2" to="/about" @click="closeMenu">About</router-link>
          <a
            class="group inline-flex items-center gap-1 py-2"
            href="/CV_EN_Nathan_LEMALE.pdf"
            download="CV Nathan LEMALE.pdf"
          >
            Resume
            <IconDownload
              :size="16"
              stroke-width="2"
              class="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
          <button
            type="button"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
            class="hover:bg-secondary-300/10 cursor-pointer rounded-full p-2 transition-colors duration-300"
            @click="toggleDark"
          >
            <IconMoon v-if="!isDark" :size="20" stroke-width="1.5" />
            <IconSun v-else :size="20" stroke-width="1.5" />
          </button>
          <a
            class="bg-primary-400 hover:bg-primary-400 inline-block transform rounded-3xl px-6 py-2 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95 active:shadow-inner"
            href="mailto:nthn.lemale@gmail.com"
          >
            Contact me
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>
