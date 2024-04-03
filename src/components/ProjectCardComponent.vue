<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import type { Router } from 'vue-router';

// Component props
interface ImageComponentProps {
  title: string;
  description: string;
  projectPage: string;
  imagePath: string;
  imageAlt?: string;
}

defineProps<ImageComponentProps>();

// Get the router element on load
let router: Router;

onMounted(() => {
  router = useRouter();
});

// Go to project page handler
const redirectToProjectPage = (projectPage: string) => {
  if (router) {
    switch (projectPage) {
      case 'medali':
        router.push('/medali');
        break;
      case 'flare':
        router.push('/flare');
        break;
      case 'area21':
        router.push('/area21');
        break;
      case 'dotfiles':
        router.push('/dotfiles');
        break;
      case 'bomberman':
        router.push('/bomberman');
        break;
      default:
        console.error('Invalid projectPage parameter', projectPage);
        break;
    }
  } else {
    console.error('Router instance not available');
  }
};
</script>

<template>
  <div class="project-card-container" @click="redirectToProjectPage(projectPage)">
    <div class="project-card-illustrationContainer">
      <img
        class="project-card-illustrationImage"
        :src="`/src/assets/images/Projects/${imagePath}.png`"
        :alt="`${imageAlt}`"
      />
    </div>
    <div class="project-card-details">
      <p class="project-card-description">{{ description }}</p>
      <p class="project-card-title">{{ title }}</p>
    </div>
  </div>
</template>

<style>
.project-card-container {
  display: flex;
  flex-direction: column;
  height: 500px;
  justify-content: center;
  width: 100%;
}

.project-card-illustrationContainer {
  display: flex;
  background-color: var(--primary-color);
  justify-content: center;
  height: 440px;
  border-radius: 20px;
  padding: 80px;
}

.project-card-illustrationImage {
  width: 100%;
  height: 100%;
  object-fit: contain;
  height: 260px;
}

.project-card-details {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  height: 60px;
  padding: 0px 20px;
}

.project-card-title {
  font-weight: 600;
  font-size: 35px;
  font-family: Momcake;
  color: var(--black);
}

.project-card-description {
  font-size: 20px;
  font-family: Momcake;
  color: var(--independance);
}

@media (min-width: 1401px) {
  .project-card-illustrationContainer {
    height: 433px;
  }

  .project-card-illustrationImage {
    height: 253px;
  }

  .project-card-details {
    height: 77px;
  }

  .project-card-title {
    font-size: 40px;
  }

  .project-card-description {
    font-size: 30px;
  }
}
</style>
