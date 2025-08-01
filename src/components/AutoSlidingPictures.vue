<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch, type PropType } from "vue";

const props = defineProps({
  images: {
    type: Array as PropType<Array<{ url: string; name: string }>>,
    required: true,
  },
});

const container = ref<HTMLDivElement | null>(null);
const visibleImages = ref<Array<{ url: string; name: string }>>([]);
const translateX = ref(0);

const ITEM_WIDTH = 90;
const SPEED = 0.6;

let animationFrame: number;
let imagesNeeded = 0;

let currentIndex = 0;

function fillImages() {
  if (!container.value) return;
  const containerWidth = container.value.offsetWidth;
  imagesNeeded = Math.ceil(containerWidth / ITEM_WIDTH) + 2;
  visibleImages.value = [];
  currentIndex = 0;

  while (visibleImages.value.length < imagesNeeded) {
    visibleImages.value.push(props.images[currentIndex % props.images.length]);
    currentIndex++;
  }
}

function animate() {
  translateX.value -= SPEED;
  if (Math.abs(translateX.value) >= ITEM_WIDTH) {
    translateX.value += ITEM_WIDTH;
    visibleImages.value.shift();
    visibleImages.value.push(props.images[currentIndex % props.images.length]);
    currentIndex++;
  }
  animationFrame = requestAnimationFrame(animate);
}

onMounted(async () => {
  await nextTick();
  fillImages();
  animationFrame = requestAnimationFrame(animate);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame);
});
watch(
  () => props.images,
  () => {
    fillImages();
    translateX.value = 0;
  },
);
</script>

<template>
  <div class="">
    <div ref="container" class="relative h-[110px] w-full overflow-x-hidden">
      <div class="flex transition-none will-change-transform" :style="{ transform: `translateX(${translateX}px)` }">
        <div
          v-for="(imgObj, idx) in visibleImages"
          :key="idx + '-' + imgObj.url"
          class="mr-[10px] flex w-[80px] flex-shrink-0 flex-col items-center"
        >
          <img
            class="h-[70px] w-[70px] rounded-none object-cover shadow-none"
            :src="imgObj.url"
            alt="Sliding Image"
            width="70"
            height="70"
          />
          <div class="mt-1 text-center text-[14px] font-medium">
            <p class="!text-sm">
              {{ imgObj.name }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
