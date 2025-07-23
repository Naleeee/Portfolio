<script setup lang="ts">
import { onMounted } from 'vue';
import type { Router } from 'vue-router';
import { useRouter } from 'vue-router';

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
        router.push('/projects/medali');
        break;
      case 'flare':
        router.push('/projects/flare');
        break;
      case 'area21':
        router.push('/projects/area21');
        break;
      case 'dotfiles':
        router.push('/projects/dotfiles');
        break;
      case 'bomberman':
        router.push('/projects/bomberman');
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
      <img
        v-if="projectPage === 'medali'"
        src="/src/assets/images/Projects/MedaliLogo.png"
        :alt="`${imageAlt} logo`" />
      <img
        v-else-if="projectPage === 'flare'"
        src="/src/assets/images/Projects/FlareLogo.png"
        :alt="`${imageAlt} logo`" />
      <img
        v-else-if="projectPage === 'area21'"
        src="/src/assets/images/Projects/Area21Logo.png"
        :alt="`${imageAlt} logo`" />
      <img
        v-else-if="projectPage === 'bomberman'"
        src="/src/assets/images/Projects/BombermanLogo.png"
        :alt="`${imageAlt} logo`" />
      <img
        v-else-if="projectPage === 'dotfiles'"
        src="/src/assets/images/Projects/DotfilesLogoOutline.png"
        :alt="`${imageAlt} logo`" />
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
  box-shadow: 0px 0px 30px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease-in-out; /* Add a transition for smooth animation */
  cursor: pointer;

  img {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-width: 70%;
    max-height: 70%;
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
}

.project-image {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: 70%;
  max-height: 70%;
  object-fit: contain;
}

.illustration:hover {
  box-shadow: 0px 0px 30px rgba(0, 0, 0, 0.3);

  img {
    transform: translate(-50%, -50%) scale(1.1);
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
