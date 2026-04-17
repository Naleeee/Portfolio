<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { gsap } from "gsap";
import { observe, unobserve } from "@/composables/useSharedObserver";

interface VinylPlayerProps {
  albumArt?: string;
  labelColor?: string;
  size?: number;
}

const props = withDefaults(defineProps<VinylPlayerProps>(), {
  albumArt: "",
  labelColor: "var(--color-primary-400)",
  size: 280,
});

const containerRef = ref<HTMLDivElement | null>(null);
const discRef = ref<HTMLDivElement | null>(null);
const tonearmRef = ref<HTMLDivElement | null>(null);

let spinTween: gsap.core.Tween | null = null;
const isPlaying = ref(false);
const prefersReducedMotion =
  typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;

function play() {
  if (prefersReducedMotion) return;
  isPlaying.value = true;
  spinTween?.play();
  gsap.to(tonearmRef.value, { rotation: 0, duration: 0.6, ease: "power2.out" });
}

function pause() {
  isPlaying.value = false;
  spinTween?.pause();
  gsap.to(tonearmRef.value, { rotation: -25, duration: 0.5, ease: "power2.inOut" });
}

function toggle() {
  if (isPlaying.value) pause();
  else play();
}

onMounted(() => {
  if (!discRef.value || prefersReducedMotion) return;

  // Continuous spin — starts paused
  spinTween = gsap.to(discRef.value, {
    rotation: 360,
    duration: 3,
    ease: "none",
    repeat: -1,
    paused: true,
  });

  // Set tonearm to "off" position
  gsap.set(tonearmRef.value, { rotation: -25 });

  // Auto-play when scrolled into view
  if (containerRef.value) {
    observe(containerRef.value, (entry) => {
      if (entry.isIntersecting && !isPlaying.value) {
        play();
      }
    });
  }
});

onBeforeUnmount(() => {
  spinTween?.kill();
  if (containerRef.value) unobserve(containerRef.value);
});
</script>

<template>
  <div
    ref="containerRef"
    class="relative cursor-pointer select-none"
    :style="{ width: `${props.size}px`, height: `${props.size}px` }"
    @click="toggle"
  >
    <!-- Vinyl disc -->
    <div
      ref="discRef"
      class="absolute inset-0 rounded-full"
      :style="{
        background: `
          radial-gradient(circle, transparent 14%, rgba(40,40,40,0.9) 14.5%, rgba(40,40,40,0.9) 15.5%, transparent 16%),
          radial-gradient(circle, transparent 30%, rgba(50,50,50,0.6) 30.3%, transparent 30.6%),
          radial-gradient(circle, transparent 40%, rgba(50,50,50,0.5) 40.3%, transparent 40.6%),
          radial-gradient(circle, transparent 50%, rgba(50,50,50,0.4) 50.3%, transparent 50.6%),
          radial-gradient(circle, transparent 60%, rgba(50,50,50,0.5) 60.3%, transparent 60.6%),
          radial-gradient(circle, transparent 70%, rgba(50,50,50,0.4) 70.3%, transparent 70.6%),
          radial-gradient(circle, transparent 80%, rgba(50,50,50,0.5) 80.3%, transparent 80.6%),
          radial-gradient(circle, transparent 90%, rgba(60,60,60,0.3) 90.3%, transparent 90.6%),
          radial-gradient(circle, transparent 95%, rgba(40,40,40,0.8) 95.5%, transparent 96%),
          radial-gradient(circle, #1a1a1a 96%, #111 100%)
        `,
        boxShadow: 'inset 0 0 30px rgba(0,0,0,0.5), 0 4px 20px rgba(0,0,0,0.3)',
      }"
    >
      <!-- Center label -->
      <div
        class="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full"
        :style="{
          width: `${props.size * 0.3}px`,
          height: `${props.size * 0.3}px`,
          backgroundColor: props.labelColor,
        }"
      >
        <img v-if="props.albumArt" :src="props.albumArt" alt="" class="h-full w-full object-cover" />
        <div v-else class="h-3 w-3 rounded-full bg-black/30" />
      </div>

      <!-- Shine overlay -->
      <div
        class="pointer-events-none absolute inset-0 rounded-full"
        style="
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, transparent 50%, rgba(0, 0, 0, 0.1) 100%);
        "
      />
    </div>

    <!-- Tonearm -->
    <div
      ref="tonearmRef"
      class="absolute"
      :style="{
        top: `${props.size * 0.05}px`,
        right: `${props.size * 0.12}px`,
        transformOrigin: 'top right',
        width: `${props.size * 0.45}px`,
        height: `${props.size * 0.06}px`,
      }"
    >
      <!-- Arm base (pivot) -->
      <div
        class="absolute -top-1 right-0 rounded-full bg-gray-400"
        :style="{ width: `${props.size * 0.05}px`, height: `${props.size * 0.05}px` }"
      />
      <!-- Arm body -->
      <div
        class="absolute top-1/2 right-0 -translate-y-1/2 rounded-full bg-gradient-to-l from-gray-400 to-gray-500"
        :style="{
          width: `${props.size * 0.4}px`,
          height: `${props.size * 0.02}px`,
        }"
      />
      <!-- Cartridge/head -->
      <div
        class="absolute top-1/2 left-0 -translate-y-1/2 rounded-sm bg-gray-600"
        :style="{
          width: `${props.size * 0.05}px`,
          height: `${props.size * 0.04}px`,
        }"
      />
    </div>

    <!-- Play/pause indicator -->
    <div
      class="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/20 px-3 py-1 text-[10px] font-medium text-white/60 opacity-0 transition-opacity duration-300"
      :class="{ 'opacity-100': !isPlaying }"
    >
      ▶ Play
    </div>
  </div>
</template>
