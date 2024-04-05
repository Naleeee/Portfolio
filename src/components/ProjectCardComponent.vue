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
  <div class="project-card-container">
    <div class="illustration" @click="redirectToProjectPage(projectPage)">
      <img :src="`/src/assets/images/Projects/${imagePath}`" :alt="`${imageAlt} logo`" />
    </div>
    <div class="details">
      <p class="description">{{ description }}</p>
      <p class="title">{{ title }}</p>
    </div>
  </div>
</template>

<style lang="scss">
.project-card-container {
  display: flex;
  flex-direction: column;
  height: 500px;
  justify-content: center;
  width: 100%;
  gap: 10px;
}

.illustration {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 430px;
  background-color: var(--primary-color);
  border-radius: 20px;
  padding: 20px;
  position: relative;
  box-shadow: 2px 5px 10px rgba(0, 0, 0, 0.2);
  cursor: pointer;

  img {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-width: 70%;
    max-height: 70%;
  }
}

.details {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  height: 60px;
  padding: 0px 20px;

  .description {
    font-size: 20px;
    font-family: Momcake;
    color: var(--independance);
  }

  .title {
    font-weight: 600;
    font-size: 35px;
    font-family: Momcake;
    color: var(--black);
  }
}

@media (min-width: 1401px) {
  .details {
    height: 77px;

    .description {
      font-size: 30px;
    }

    .title {
      font-size: 40px;
    }
  }
}
</style>
