<template>
  <div class="scrolling-container overflow-hidden relative w-full">
    <div class="animate-scroll flex gap-8 items-center" :style="scrollStyles">
      <!-- First set of icons -->
      <template v-for="(icon, index) in icons" :key="`first-${index}`">
        <div class="icon-wrapper flex-shrink-0 w-12 h-12 flex items-center justify-center">
          <i :class="icon" class="text-2xl text-gray-700"></i>
        </div>
      </template>

      <!-- Duplicate set for seamless scrolling -->
      <template v-for="(icon, index) in icons" :key="`second-${index}`">
        <div class="icon-wrapper flex-shrink-0 w-12 h-12 flex items-center justify-center">
          <i :class="icon" class="text-2xl text-gray-700"></i>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ScrollingIcons',
  data() {
    return {
      icons: [
        'fas fa-heart',
        'fas fa-star',
        'fas fa-cloud',
        'fas fa-moon',
        'fas fa-sun',
        'fas fa-music',
        'fas fa-camera',
        'fas fa-bell',
      ],
      scrollSpeed: 20, // seconds for one complete scroll
    };
  },
  computed: {
    scrollStyles() {
      return {
        animation: `scroll ${this.scrollSpeed}s linear infinite`,
      };
    },
  },
};
</script>

<style scoped>
.scrolling-container {
  height: 4rem;
}

@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-scroll {
  will-change: transform;
}
</style>
