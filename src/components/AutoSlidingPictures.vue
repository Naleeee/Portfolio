<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch, type PropType } from 'vue';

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
  <div class="slider-wrapper">
    <div class="slider-container" ref="container">
      <div class="slider-track" :style="{ transform: `translateX(${translateX}px)` }" ref="track">
        <div
          v-for="(imgObj, idx) in visibleImages"
          :key="idx + '-' + imgObj.url"
          class="slider-item">
          <img :src="imgObj.url" class="slider-image" alt="Sliding Image" width="70" height="70" />
          <div class="slider-caption">
            {{ imgObj.name }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.slider-wrapper {
  width: 100%;
  height: 100%;
}
.slider-container {
  width: 100%;
  overflow-x: hidden;
  position: relative;
  height: 110px;
}
.slider-track {
  display: flex;
  transition: none;
  will-change: transform;
}
.slider-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 80px;
  margin-right: 10px;
  flex-shrink: 0;
}
.slider-image {
  height: 70px !important;
  object-fit: cover !important;
  width: 70px;
  box-shadow: none !important;
  border-radius: 0px !important;
}
.slider-caption {
  font-size: 14px;
  font-weight: 500;
  margin-top: 4px;
  text-align: center;
}
</style>
