<script setup lang="ts">
const props = defineProps({
  title: String,
});
</script>

<template>
  <div class="bg-primary-400 text-text-primary inline-block rounded-4xl px-[15px] py-[10px] text-base">
    {{ props.title }}
  </div>
</template>
