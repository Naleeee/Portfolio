<script setup lang="ts">
import { IconChevronRight } from '@tabler/icons-vue';
import { computed, ref } from 'vue';

defineEmits(['click']);

const props = defineProps({
  isActive: Boolean,
  companyName: String,
  startDate: String,
  endDate: String,
});

const isHovered = ref(false);

const containerClass = computed(() => ({
  container: true,
  'is-active': props.isActive,
}));
</script>

<template>
  <div
    :class="containerClass"
    class="container"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    @click="$emit('click')">
    <div class="icon-wrapper" :class="{ visible: isHovered || props.isActive }">
      <IconChevronRight color="var(--black)" />
    </div>
    <div class="text-content">
      <h1>{{ props.companyName }}</h1>
      <p>{{ props.startDate }} - {{ props.endDate }}</p>
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  width: 100%;
  height: 100%;
  padding: 0px 20px;
  cursor: pointer;
  gap: 10px;
  transition: background-color 0.3s ease;

  h1 {
    font-size: 20px;
    font-family: 'Momcake';
    font-weight: bold;
    width: 100%;
  }

  p {
    font-size: 12px;
    white-space: nowrap;
    flex-wrap: nowrap;
  }

  .container.is-active {
    background-color: var(--dark-white);
  }

  .icon-wrapper {
    opacity: 0;
    transform: translateX(-10px);
    transition:
      opacity 0.3s ease,
      transform 0.3s ease;
    display: flex;
    align-items: center;
  }

  .icon-wrapper.visible {
    opacity: 1;
    transform: translateX(0);
  }
}

.text-content {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  height: 100%;
  min-height: 65px;
  border-bottom: 1px solid var(--independance);
  padding: 0px 10px;

  &:hover {
    background-color: var(--dark-white);
  }
}

@media (min-width: 1401px) {
  .container {
    h1 {
      font-size: 28px;
    }

    p {
      font-size: 16px;
    }
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .container {
    h1 {
      font-size: 28px;
    }

    p {
      font-size: 16px;
    }
  }
}
</style>
