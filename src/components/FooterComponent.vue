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
  <div class="footerContainer">
    <div class="footerIconContainer">
      <IconBrandGithub color="var(--white)" :size="40" stroke-width="1" @click="OpenGithub" />
      <IconBrandLinkedin color="var(--white)" :size="40" stroke-width="1" @click="OpenLinkedin" />
    </div>
    <div class="footerLinksContainer">
      <router-link to="/" class="footerLink">Home</router-link>
      <router-link to="/about" class="footerLink">About</router-link>
      <a
        href="../../public/Files/CV_Nathan_Lemale.pdf"
        download="CV Nathan LEMALE"
        class="footerLink"
        >Resume</a
      >
      <a href="#" @click="OpenDefaultMailApp" class="footerLink">Contact me</a>
    </div>
    <p class="footerLink">Nathan LEMALE - 2024</p>
  </div>
</template>

<style>
.footerContainer {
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

.footerIconContainer {
  display: flex;
  gap: 30px;
}

.footerLinksContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
}

.footerLink {
  color: var(--white);
  text-decoration: none;
  font-size: 18px;
  border: none;
  background: none;
  font-weight: 400;
  font-family: Montserrat;
}

@media (min-width: 1401px) {
  .footerContainer {
    flex-direction: row-reverse;
    justify-content: center;
    align-items: center;
  }

  .footerLinksContainer {
    flex-direction: row;
    flex-grow: 1;
    justify-content: flex-end;
    max-width: 824px;
  }
}
</style>
