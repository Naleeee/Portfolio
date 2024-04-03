<script setup lang="ts">
import IconButtonComponent from '@/components/IconButtonComponent.vue';
</script>

<template>
  <div class="not-found-container">
    <h1>4<span>0</span>4</h1>
    <p>The page you're looking for doesn't exist !</p>
    <IconButtonComponent :about="false" />
  </div>
</template>

<style>
.not-found-container {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  height: calc(100vh - 60px);

  h1 {
    font-weight: 800;
    font-size: 150px;
    font-family: Momcake;
    color: var(--independance);

    span {
      font-weight: 800;
      font-size: 150px;
      font-family: Momcake;
      color: var(--very-light-tangelo);
    }
  }

  p {
    font-weight: 600;
    font-size: 20px;
    font-family: Montserrat;
    color: var(--independance);
    text-transform: uppercase;
    text-align: center;
  }
}

@media (min-width: 1401px) {
  .not-found-container {
    height: calc(100vh - 80px);
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .not-found-container {
    height: calc(100vh - 80px);
  }
}
</style>
