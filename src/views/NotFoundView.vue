<script setup lang="ts">
import { useHead } from "@unhead/vue";
import ButtonComponent from "@/components/ButtonComponent.vue";

useHead({ title: "Page Not Found — Nathan LEMALE" });
import { IconHome } from "@tabler/icons-vue";
import { useRouter } from "vue-router";

const router = useRouter();

function navigateToHome() {
  router.push({ name: "Home" });
}
</script>

<template>
  <div class="bg-background-200 flex h-[calc(100vh-70px)] w-full flex-col items-center justify-center gap-4">
    <h1 class="text-8xl">4<span class="!text-primary-400">0</span>4</h1>
    <p class="!text-xl">The page you're looking for doesn't exist !</p>
    <ButtonComponent title="Back to home" :icon="IconHome" color-class="bg-secondary-300" @click="navigateToHome" />
  </div>
</template>
