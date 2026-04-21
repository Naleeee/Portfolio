<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";

interface AutoSlidingPicturesProps {
  images: { url: string; name: string; darkInvert?: boolean }[];
}

const props = defineProps<AutoSlidingPicturesProps>();

const container = ref<HTMLDivElement | null>(null);
const innerContainer = ref<HTMLDivElement | null>(null);
const visibleImages = ref<Array<{ url: string; name: string; darkInvert?: boolean }>>([]);

const ITEM_WIDTH = 90;
const SPEED = 0.6;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let animationFrame = 0;
let imagesNeeded = 0;
let currentIndex = 0;
let translateX = 0;
let isVisible = false;
let observer: IntersectionObserver | null = null;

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
  if (!isVisible) {
    animationFrame = requestAnimationFrame(animate);
    return;
  }

  translateX -= SPEED;
  if (Math.abs(translateX) >= ITEM_WIDTH) {
    translateX += ITEM_WIDTH;
    visibleImages.value.shift();
    visibleImages.value.push(props.images[currentIndex % props.images.length]);
    currentIndex++;
  }

  if (innerContainer.value) {
    innerContainer.value.style.transform = `translateX(${translateX}px)`;
  }

  animationFrame = requestAnimationFrame(animate);
}

onMounted(async () => {
  await nextTick();
  fillImages();
  if (prefersReducedMotion) return;
  animationFrame = requestAnimationFrame(animate);

  if (container.value) {
    observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(container.value);
  }
});

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame);
  observer?.disconnect();
  observer = null;
});

watch(
  () => props.images,
  () => {
    cancelAnimationFrame(animationFrame);
    fillImages();
    translateX = 0;
    if (innerContainer.value) {
      innerContainer.value.style.transform = `translateX(0px)`;
    }
    animationFrame = requestAnimationFrame(animate);
  },
);
</script>

<template>
  <div ref="container" class="overflow-x-hidden">
    <div ref="innerContainer" class="flex transition-none will-change-transform">
      <div
        v-for="(imgObj, idx) in visibleImages"
        :key="idx + '-' + imgObj.url"
        class="mr-[10px] flex w-[80px] flex-shrink-0 flex-col items-center"
      >
        <img
          class="h-[70px] w-[70px] rounded-none object-cover shadow-none"
          :class="{ 'dark:invert': imgObj.darkInvert }"
          :src="imgObj.url"
          :alt="imgObj.name"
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
</template>
