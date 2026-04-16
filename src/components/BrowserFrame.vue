<script setup lang="ts">
interface BrowserFrameProps {
  url?: string;
}

withDefaults(defineProps<BrowserFrameProps>(), {
  url: "",
});
</script>

<template>
  <div class="overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">
    <!-- Browser chrome bar -->
    <div class="flex items-center gap-2 px-4 py-3">
      <div class="flex gap-1.5">
        <span class="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span class="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span class="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <div v-if="url" class="ml-2 flex-1 truncate rounded-md bg-black/[0.03] px-3 py-1 font-mono text-xs text-gray-400">
        {{ url }}
      </div>
    </div>
    <!-- Content — slight negative margin clips edge artifacts from screenshots -->
    <div class="-mx-px -mb-px overflow-hidden">
      <slot />
    </div>
  </div>
</template>
