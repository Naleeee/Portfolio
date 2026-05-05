<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import createGlobe from "cobe";
import { observe, unobserve } from "@/composables/useSharedObserver";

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
    { name: "Sicily", lat: 37.5, lng: 14.3 },
    { name: "Tunisia", lat: 34.0, lng: 9.0 },
    { name: "Portugal", lat: 39.4, lng: -8.2 },
    { name: "Spain", lat: 40.4, lng: -3.7 },
    { name: "Luxembourg", lat: 49.8, lng: 6.1 },
    { name: "Belgium", lat: 50.5, lng: 4.5 },
  ],
});

const canvasRef = ref<HTMLCanvasElement | null>(null);
const wrapperRef = ref<HTMLDivElement | null>(null);

const prefersReducedMotion =
  typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;

let globe: ReturnType<typeof createGlobe> | null = null;
let rafId = 0;
let phi = 0;
let isVisible = false;

function animate() {
  if (isVisible) {
    phi += 0.003;
    globe?.update({ phi });
  }
  rafId = requestAnimationFrame(animate);
}

onMounted(() => {
  if (!canvasRef.value || prefersReducedMotion) return;

  const markers = props.locations.map((loc) => ({
    location: [loc.lat, loc.lng] as [number, number],
    size: 0.05,
  }));

  const isDark = document.documentElement.classList.contains("dark");

  globe = createGlobe(canvasRef.value, {
    devicePixelRatio: 2,
    width: props.size * 2,
    height: props.size * 2,
    phi: 0,
    theta: 0.25,
    dark: isDark ? 1 : 0,
    diffuse: 2,
    mapSamples: 40000,
    mapBrightness: isDark ? 8 : 4,
    mapBaseBrightness: isDark ? 0.08 : 0.01,
    baseColor: isDark ? [0.15, 0.15, 0.2] : [0.55, 0.6, 0.7],
    markerColor: [1, 0.47, 0.13],
    glowColor: isDark ? [0.08, 0.08, 0.12] : [0.9, 0.9, 0.95],
    markers,
  });

  if (wrapperRef.value) {
    observe(wrapperRef.value, (entry) => {
      isVisible = entry.isIntersecting;
    });
  }

  animate();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId);
  globe?.destroy();
  globe = null;
  if (wrapperRef.value) unobserve(wrapperRef.value);
});
</script>

<template>
  <div
    ref="wrapperRef"
    class="relative"
    :style="{
      width: `${props.size}px`,
      height: `${props.size}px`,
      filter: 'drop-shadow(0 0 8px rgba(120, 130, 150, 0.15))',
    }"
  >
    <canvas
      ref="canvasRef"
      :width="props.size * 2"
      :height="props.size * 2"
      :style="{ width: `${props.size}px`, height: `${props.size}px` }"
    />
  </div>
</template>
