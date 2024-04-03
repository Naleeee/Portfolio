<script setup lang="ts">
import { onMounted } from 'vue';
import { IconUser, IconHome } from '@tabler/icons-vue';
import { useRouter } from 'vue-router';
import type { Router } from 'vue-router';

interface ImageComponentProps {
  about: boolean;
}
defineProps<ImageComponentProps>();

let router: Router;

onMounted(() => {
  router = useRouter();
});

function GoToPage(about: boolean) {
  if (about == true) {
    router.push('/about');
  } else {
    router.push('/');
  }
}
</script>

<template>
  <button @click="GoToPage(about)" class="button">
    <IconUser v-if="about" />
    <IconHome v-else />
    <span v-if="about">About me</span>
    <span v-else>Back to home</span>
    <div class="arrow">›</div>
  </button>
</template>

<style>
.button {
  width: 200px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  padding: 0px 15px;
  background-color: var(--independance);
  border-radius: 25px;
  color: var(--white);
  border: none;
  position: relative;
  cursor: pointer;
  transition-duration: 0.2s;
  box-shadow: 0 0.4em 1em rgba(0, 0, 0, 0.2);

  span {
    font-family: Montserrat;
    font-weight: 600;
    font-size: 16px;
  }
}

.arrow {
  position: absolute;
  right: 0;
  width: 40px;
  height: 100%;
  font-size: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.button:hover {
  background-color: var(--independance);
  transition-duration: 0.2s;
}

.button:hover .arrow {
  animation: slide-right 0.6s ease-out both;
}

@keyframes slide-right {
  0% {
    transform: translateX(-10px);
    opacity: 0;
  }

  100% {
    transform: translateX(0);
    opacity: 1;
  }
}

.button:active {
  transform: translate(1px, 1px);
  transition-duration: 0.2s;
}
</style>
