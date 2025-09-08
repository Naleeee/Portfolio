<script setup lang="ts">
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-vue";
function OpenUrl(url: string) {
  window.open(url, "_blank");
}

function OpenDefaultMailApp() {
  window.location.href = "mailto:nthn.lemale@gmail.com?subject=Test%20subject&body=Test%message";
}
</script>

<template>
  <div
    class="bg-secondary-300 text-text-secondary flex h-[60vh] flex-col items-center justify-center gap-8 px-[13vw] md:h-[20vh] md:flex-row-reverse md:max-lg:p-[6vw]"
  >
    <div class="flex justify-center gap-6 md:max-lg:gap-4">
      <IconBrandGithub
        class="cursor-pointer"
        :size="40"
        stroke-width="1"
        @click="OpenUrl('https://github.com/Naleeee')"
      />
      <IconBrandLinkedin
        :size="40"
        stroke-width="1"
        style="cursor: pointer"
        @click="OpenUrl('https://www.linkedin.com/in/nathan-lemale/')"
      />
    </div>
    <div class="flex flex-col items-center justify-center gap-2 whitespace-nowrap md:flex-row md:max-lg:gap-4">
      <router-link to="/">Home</router-link>
      <router-link to="/about">About</router-link>
      <a href="/CV_EN_Nathan_LEMALE.pdf" download="CV Nathan LEMALE">Resume</a>
      <a class="footer-link" href="#" @click="OpenDefaultMailApp">Contact me</a>
    </div>
    <p class="!text-text-secondary md:w-full">Nathan LEMALE - 2025</p>
  </div>
</template>
