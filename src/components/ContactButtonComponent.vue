<script setup lang="ts">
function OpenDefaultMailApp() {
  window.location.href = 'mailto:nthn.lemale@gmail.com?subject=Test%20subject&body=Test%message';
}
</script>

<template>
  <button v-on:click="OpenDefaultMailApp" class="contact-button-container full-rounded">
    <span>Contact me</span>
    <div class="border full-rounded"></div>
  </button>
</template>

<style>
.contact-button-container {
  position: relative;
  width: 200px;
  padding: 0.8em 1.9em 0.8em 1.9em;
  border: none;
  background: var(--very-light-tangelo);
  transition: all 0.1s linear;
  box-shadow: 0 0.4em 1em rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

.contact-button-container:active {
  transform: scale(0.95);
}

.contact-button-container span {
  color: var(--white);
  font-family: 'Montserrat';
  font-weight: 600;
  font-size: 20px;
  text-transform: capitalize;
}

.contact-button-container .border {
  position: absolute;
  border: 0.2em solid var(--very-light-tangelo);
  transition: all 0.3s 0.08s linear;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  transform: translate(-50%, -50%);
}

.contact-button-container:hover .border {
  display: block;
  width: 108%;
  height: 125%;
}

.full-rounded {
  border-radius: 2em;
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .contact-button-container {
    width: 140px;
  }

  .contact-button-container span {
    font-size: 14px;
  }
}
</style>
