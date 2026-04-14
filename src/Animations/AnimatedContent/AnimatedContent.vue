<!--
	Installed from https://vue-bits.dev/ui/
-->

<script setup lang="ts">
import { onMounted, onUnmounted, watch, useTemplateRef } from "vue";
import { gsap } from "gsap";

interface AnimatedContentProps {
  distance?: number;
  direction?: "vertical" | "horizontal";
  reverse?: boolean;
  duration?: number;
  ease?: string | ((progress: number) => number);
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  threshold?: number;
  delay?: number;
  className?: string;
}

const props = withDefaults(defineProps<AnimatedContentProps>(), {
  distance: 100,
  direction: "vertical",
  reverse: false,
  duration: 0.8,
  ease: "power3.out",
  initialOpacity: 0,
  animateOpacity: true,
  scale: 1,
  threshold: 0.1,
  delay: 0,
  className: "",
});

const emit = defineEmits<{
  complete: [];
}>();

const containerRef = useTemplateRef<HTMLDivElement>("containerRef");
let currentTween: gsap.core.Tween | null = null;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const createAnimation = () => {
  const el = containerRef.value;
  if (!el) return;

  if (prefersReducedMotion) {
    gsap.set(el, { opacity: 1 });
    return;
  }

  // Kill only this instance's tween and trigger
  if (currentTween) {
    currentTween.scrollTrigger?.kill();
    currentTween.kill();
    currentTween = null;
  }
  gsap.killTweensOf(el);

  const axis = props.direction === "horizontal" ? "x" : "y";
  const offset = props.reverse ? -props.distance : props.distance;
  const startPct = (1 - props.threshold) * 100;

  gsap.set(el, {
    [axis]: offset,
    scale: props.scale,
    opacity: props.animateOpacity ? props.initialOpacity : 1,
  });

  currentTween = gsap.to(el, {
    [axis]: 0,
    scale: 1,
    opacity: 1,
    duration: props.duration,
    ease: props.ease,
    delay: props.delay,
    onComplete: () => emit("complete"),
    scrollTrigger: {
      trigger: el,
      start: `top ${startPct}%`,
      toggleActions: "play none none none",
      once: true,
    },
  });
};

onMounted(() => {
  createAnimation();
});

watch(
  () => [
    props.distance,
    props.direction,
    props.reverse,
    props.duration,
    props.ease,
    props.initialOpacity,
    props.animateOpacity,
    props.scale,
    props.threshold,
    props.delay,
  ],
  () => {
    createAnimation();
  },
);

onUnmounted(() => {
  const el = containerRef.value;
  if (currentTween) {
    currentTween.scrollTrigger?.kill();
    currentTween.kill();
    currentTween = null;
  }
  if (el) {
    gsap.killTweensOf(el);
  }
});
</script>

<template>
  <div ref="containerRef" :class="`animated-content ${props.className}`">
    <slot />
  </div>
</template>

<style scoped>
/* GSAP will handle all transforms and opacity */
</style>
