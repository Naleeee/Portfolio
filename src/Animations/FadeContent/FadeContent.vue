<!--
	Installed from https://vue-bits.dev/ui/
-->

<template>
  <div
    ref="elementRef"
    :class="className"
    :style="{
      opacity: inView ? 1 : initialOpacity,
      transform: inView ? 'translateY(0)' : 'translateY(24px)',
      transition: `opacity ${duration}ms ${easing}, filter ${duration}ms ${easing}, transform ${duration}ms ${easing}`,
      filter: blur ? (inView ? 'blur(0px)' : 'blur(10px)') : 'none',
    }"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, useTemplateRef } from "vue";

interface Props {
  blur?: boolean;
  duration?: number;
  easing?: string;
  delay?: number;
  threshold?: number;
  initialOpacity?: number;
  className?: string;
}

const props = withDefaults(defineProps<Props>(), {
  blur: false,
  duration: 1000,
  easing: "ease-out",
  delay: 0,
  threshold: 0.1,
  initialOpacity: 0,
  className: "",
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const inView = ref(prefersReducedMotion);
const elementRef = useTemplateRef<HTMLDivElement>("elementRef");
let observer: IntersectionObserver | null = null;

onMounted(() => {
  if (prefersReducedMotion) return;

  const element = elementRef.value;
  if (!element) return;

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        observer?.unobserve(element);
        setTimeout(() => {
          inView.value = true;
        }, props.delay);
      }
    },
    { threshold: props.threshold },
  );

  observer.observe(element);
});

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
  }
});
</script>
