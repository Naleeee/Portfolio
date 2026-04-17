<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import createGlobe from "cobe";

interface Location {
  name: string;
  lat: number;
  lng: number;
}

interface GlobeProps {
  size?: number;
  locations?: Location[];
}

const props = withDefaults(defineProps<GlobeProps>(), {
  size: 160,
  locations: () => [
    { name: "France", lat: 46.6, lng: 2.3 },
    { name: "South Korea", lat: 35.9, lng: 127.8 },
    { name: "Sweden", lat: 62.0, lng: 15.0 },
    { name: "Cyprus", lat: 35.1, lng: 33.4 },
    { name: "Azores", lat: 37.7, lng: -25.7 },
    { name: "England", lat: 52.4, lng: -1.5 },
  ],
});

const canvasRef = ref<HTMLCanvasElement | null>(null);
const containerRef = ref<HTMLDivElement | null>(null);

const prefersReducedMotion =
  typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;

let globe: ReturnType<typeof createGlobe> | null = null;
let phi = 0;
let rafId = 0;
let isDragging = false;
let pointerX = 0;

function onPointerDown(e: PointerEvent) {
  isDragging = true;
  pointerX = e.clientX;
}

function onPointerMove(e: PointerEvent) {
  if (!isDragging) return;
  const delta = e.clientX - pointerX;
  pointerX = e.clientX;
  phi += delta * 0.005;
}

function onPointerUp() {
  isDragging = false;
}

function animate() {
  if (!isDragging) {
    phi += 0.003;
  }
  globe?.update({ phi });
  rafId = requestAnimationFrame(animate);
}

onMounted(() => {
  if (!canvasRef.value || prefersReducedMotion) return;

  const markers = props.locations.map((loc) => ({
    location: [loc.lat, loc.lng] as [number, number],
    size: 0.06,
  }));

  const isDark = document.documentElement.classList.contains("dark");

  globe = createGlobe(canvasRef.value, {
    devicePixelRatio: 2,
    width: props.size * 2,
    height: props.size * 2,
    phi: 0,
    theta: 0.25,
    dark: isDark ? 1 : 0,
    diffuse: 1.2,
    mapSamples: 16000,
    mapBrightness: 6,
    mapBaseBrightness: isDark ? 0.05 : 0,
    baseColor: isDark ? [0.3, 0.3, 0.3] : [0.62, 0.65, 0.76],
    markerColor: [1, 0.47, 0.13],
    glowColor: isDark ? [0.3, 0.3, 0.3] : [1, 1, 1],
    markers,
  });

  animate();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId);
  globe?.destroy();
  globe = null;
});
</script>

<template>
  <div ref="containerRef" class="flex flex-col items-center gap-2">
    <div
      class="relative cursor-grab active:cursor-grabbing"
      :style="{ width: `${props.size}px`, height: `${props.size}px` }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointerleave="onPointerUp"
    >
      <canvas
        ref="canvasRef"
        :width="props.size * 2"
        :height="props.size * 2"
        :style="{ width: `${props.size}px`, height: `${props.size}px` }"
      />
    </div>
    <!-- Location chips -->
    <div class="flex flex-wrap justify-center gap-1">
      <span
        v-for="loc in props.locations"
        :key="loc.name"
        class="bg-primary-400/10 text-primary-400 rounded-full px-2 py-0.5 text-[9px] font-medium"
      >
        {{ loc.name }}
      </span>
    </div>
  </div>
</template>
