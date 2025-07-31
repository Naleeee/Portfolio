<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  imagePath: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <div>
    <div>
      <img :src="props.imagePath" alt="Project Image" />
      <p>{{ props.title }}</p>
    </div>
    <div>
      <p>{{ props.description }}</p>
    </div>
  </div>
</template>
