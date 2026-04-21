<!--
	Installed from https://vue-bits.dev/ui/
-->

<template>
  <h2 ref="containerRef" :class="`overflow-hidden ${containerClassName}`">
    <span
      :class="`inline-block text-center leading-relaxed font-black ${textClassName}`"
      style="font-size: clamp(1.2rem, 3.5vw, 4.5rem)"
    >
      <span v-for="(char, index) in splitText" :key="index" class="char inline-block opacity-0">
        {{ char === " " ? "\u00A0" : char }}
      </span>
    </span>
  </h2>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, watch, useTemplateRef } from "vue";
import { gsap } from "gsap";

interface Props {
  children: string;
  scrollContainerRef?: { current: HTMLElement | null };
  containerClassName?: string;
  textClassName?: string;
  animationDuration?: number;
  ease?: string;
  scrollStart?: string;
  scrollEnd?: string;
  stagger?: number;
}

const props = withDefaults(defineProps<Props>(), {
  scrollContainerRef: undefined,
  containerClassName: "",
  textClassName: "",
  animationDuration: 1,
  ease: "back.inOut(2)",
  scrollStart: "center bottom+=50%",
  scrollEnd: "bottom bottom-=40%",
  stagger: 0.03,
});

const containerRef = useTemplateRef<HTMLElement>("containerRef");
let scrollTriggerInstance: globalThis.ScrollTrigger | null = null;
let currentTween: gsap.core.Tween | null = null;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const splitText = computed(() => {
  const text = typeof props.children === "string" ? props.children : "";
  return text.split("");
});

const initializeAnimation = () => {
  const el = containerRef.value;
  if (!el) return;

  if (prefersReducedMotion) {
    const chars = el.querySelectorAll(".char");
    chars.forEach((c) => {
      (c as HTMLElement).style.opacity = "1";
      (c as HTMLElement).style.transform = "none";
    });
    return;
  }

  const scroller =
    props.scrollContainerRef && props.scrollContainerRef.current ? props.scrollContainerRef.current : window;

  if (currentTween) {
    currentTween.kill();
    currentTween = null;
  }
  if (scrollTriggerInstance) {
    scrollTriggerInstance.kill();
    scrollTriggerInstance = null;
  }

  const charElements = el.querySelectorAll(".char");
  charElements.forEach((c) => {
    (c as HTMLElement).style.willChange = "";
  });

  const tl = gsap.fromTo(
    charElements,
    {
      willChange: "opacity, transform",
      opacity: 0,
      yPercent: 120,
      scaleY: 2.3,
      scaleX: 0.7,
      transformOrigin: "50% 0%",
    },
    {
      duration: props.animationDuration,
      ease: props.ease,
      opacity: 1,
      yPercent: 0,
      scaleY: 1,
      scaleX: 1,
      stagger: props.stagger,
      scrollTrigger: {
        trigger: el,
        scroller,
        start: props.scrollStart,
        toggleActions: "play none none none",
        once: true,
      },
    },
  );

  currentTween = tl;
  scrollTriggerInstance = tl.scrollTrigger || null;
};

onMounted(() => {
  initializeAnimation();
});

onUnmounted(() => {
  if (currentTween) {
    currentTween.kill();
    currentTween = null;
  }
  if (scrollTriggerInstance) {
    scrollTriggerInstance.kill();
    scrollTriggerInstance = null;
  }
});

watch(
  [
    () => props.children,
    () => props.scrollContainerRef,
    () => props.animationDuration,
    () => props.ease,
    () => props.scrollStart,
    () => props.scrollEnd,
    () => props.stagger,
  ],
  async () => {
    await nextTick();
    initializeAnimation();
  },
  { deep: true },
);
</script>
