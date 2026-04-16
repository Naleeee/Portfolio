<script setup lang="ts">
interface TagProps {
  title: string;
}

const props = defineProps<TagProps>();
</script>

<template>
  <span
    class="bg-primary-400/15 border-primary-400/40 text-primary-500 inline-block rounded-md border px-3 py-1 text-xs font-medium tracking-wide uppercase"
  >
    {{ props.title }}
  </span>
</template>
