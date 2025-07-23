<script setup lang="ts">
const props = defineProps({
  title: String,
});
</script>

<template>
  <div>
    {{ props.title }}
  </div>
</template>

<style scoped>
div {
  padding: 10px 15px;
  background-color: var(--very-light-tangelo);
  border-radius: 20px;
  font-size: 16px;
  color: #000000;
}
</style>
