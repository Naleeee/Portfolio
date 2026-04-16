<script setup lang="ts">
import { useHead } from "@unhead/vue";
import { useI18n } from "vue-i18n";
import ButtonComponent from "@/components/ButtonComponent.vue";

const { t } = useI18n();
useHead({ title: () => t("notFound.title") });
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
    <p class="!text-xl">{{ t("notFound.message") }}</p>
    <ButtonComponent
      :title="t('notFound.backHome')"
      :icon="IconHome"
      color-class="bg-secondary-300"
      @click="navigateToHome"
    />
  </div>
</template>
