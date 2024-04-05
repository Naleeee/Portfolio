<script setup lang="ts">
import { IconBrandGithub } from '@tabler/icons-vue';
import { IconBrandLinkedin } from '@tabler/icons-vue';

function OpenGithub() {
  window.open('https://github.com/Naleeee', '_blank');
}

function OpenLinkedin() {
  window.open('https://www.linkedin.com/in/nathan-lemale/', '_blank');
}

function OpenDefaultMailApp() {
  window.location.href = 'mailto:nthn.lemale@gmail.com?subject=Test%20subject&body=Test%message';
}
</script>

<template>
  <div class="footer-container">
    <div class="footer-icon-container">
      <IconBrandGithub
        color="var(--white)"
        :size="40"
        stroke-width="1"
        style="cursor: pointer"
        @click="OpenGithub"
      />
      <IconBrandLinkedin
        color="var(--white)"
        :size="40"
        stroke-width="1"
        style="cursor: pointer"
        @click="OpenLinkedin"
      />
    </div>
    <div class="footer-links-container">
      <router-link to="/" class="footer-link">Home</router-link>
      <router-link to="/about" class="footer-link">About</router-link>
      <a href="/CV_Nathan_Lemale.pdf" download="CV Nathan LEMALE" class="footer-link">Resume</a>
      <a href="#" @click="OpenDefaultMailApp" class="footer-link">Contact me</a>
    </div>
    <p class="footer-link">Nathan LEMALE - 2024</p>
  </div>
</template>

<style>
.footer-container {
  display: flex;
  flex-direction: column;
  min-height: 200px;
  justify-content: center;
  align-items: center;
  width: 100%;
  background-color: var(--independance);
  gap: 70px;
  padding: 40px;
}

.footer-icon-container {
  display: flex;
  gap: 30px;
}

.footer-links-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
}

.footer-link {
  color: var(--white);
  text-decoration: none;
  font-size: 18px;
  border: none;
  background: none;
  font-weight: 400;
  font-family: Montserrat;
}

@media (min-width: 1401px) {
  .footer-container {
    flex-direction: row-reverse;
    justify-content: center;
    align-items: center;
  }

  .footer-links-container {
    flex-direction: row;
    flex-grow: 1;
    justify-content: flex-end;
    max-width: 824px;
  }
}
</style>
