<script setup lang="ts">
import { IconChevronRight } from '@tabler/icons-vue';
import { ref } from 'vue';

defineEmits(['click']);

const props = defineProps({
  isActive: Boolean,
  companyName: String,
  startDate: String,
  endDate: String,
});

const isHovered = ref(false);
</script>

<template>
  <div
    class="container"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    @click="$emit('click')">
    <IconChevronRight v-if="isActive || isHovered" color="var(--black)" />
    <h1>{{ props.companyName }}</h1>
    <p>{{ props.startDate }} - {{ props.endDate }}</p>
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
  padding: 20px;
  cursor: pointer;
  gap: 10px;
  border-bottom: 1px solid var(--independance);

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
