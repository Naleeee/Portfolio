<script setup lang="ts">
import { RouterView } from 'vue-router';
import NavBar from '@/components/NavBarComponent.vue';
import Footer from '@/components/FooterComponent.vue';
</script>

<template>
  <NavBar />
  <RouterView />
  <Footer />
</template>

<style lang="scss">
@import '@/styles/main.scss';
</style>
