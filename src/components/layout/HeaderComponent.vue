<script setup lang="ts">
import { ref } from "vue";
import LogoName from "@/assets/images/LogoName.svg";
import { useRouter } from "vue-router";

const router = useRouter();

const menuOpen = ref(false);

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function OpenDefaultMailApp() {
  window.location.href = "mailto:nthn.lemale@gmail.com";
}
function switchPage(page: string) {
  menuOpen.value = false;
  router.push({ name: page });
}
</script>

<template>
  <header
    class="bg-background-100 fixed top-0 left-0 z-30 flex h-[70px] w-full flex-row items-center border-b px-[10vw] md:px-[15vw]"
  >
    <div class="flex h-[4vh] w-full items-center">
      <img class="cursor-pointer" :src="LogoName" alt="Logo" @click="router.push({ name: 'Home' })" />
    </div>

    <button
      class="flex cursor-pointer flex-col items-center justify-center outline-none md:hidden"
      aria-label="Open menu"
      @click="toggleMenu"
    >
      <span class="mb-1 block h-[3px] w-6 rounded bg-black transition-all" />
      <span class="mb-1 block h-[3px] w-6 rounded bg-black transition-all" />
      <span class="block h-[3px] w-6 rounded bg-black transition-all" />
    </button>

    <div v-if="menuOpen" class="fixed inset-0 z-40 bg-black/30 md:hidden" @click="menuOpen = false"></div>
    <nav>
      <div
        class="bg-background-200 fixed top-0 right-0 z-50 flex h-full w-72 transform flex-col items-center gap-8 px-8 py-8 shadow-lg transition-transform duration-300 md:static md:w-full md:flex-row md:items-center md:gap-6 md:bg-transparent md:p-0 md:shadow-none"
        :class="[menuOpen ? 'translate-x-0' : 'translate-x-full', 'md:translate-x-0', 'md:flex']"
      >
        <a class="cursor-pointer" @click="switchPage('Home')">Home</a>
        <a class="cursor-pointer" @click="switchPage('About')">About</a>
        <a href="/CV_EN_Nathan_LEMALE.pdf" download="CV Nathan LEMALE">Resume</a>
        <a
          class="bg-primary-400 inline-block transform cursor-pointer rounded-3xl bg-gradient-to-r px-6 py-2 font-semibold text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl focus:outline-none active:scale-95 active:shadow-inner"
          href="#"
          @click="OpenDefaultMailApp"
        >
          Contact me
        </a>
      </div>
    </nav>
  </header>
</template>
