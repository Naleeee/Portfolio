<script setup lang="ts">
interface ImageComponentProps {
  text: string;
  link: string;
}

defineProps<ImageComponentProps>();

const OpenLink = (link: string) => {
  window.open(link, '_blank');
};
</script>

<template>
  <button class="cssbuttons-io-button" @click="OpenLink(link)">
    <div class="icon">
      <svg height="24" width="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0h24v24H0z" fill="none"></path>
        <path
          d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z"
          fill="currentColor"
        ></path>
      </svg>
    </div>
    <span>{{ text }}</span>
  </button>
</template>

<style>
.cssbuttons-io-button {
  background: var(--very-light-tangelo);
  color: white;
  font-family: inherit;
  padding: 0.35em;
  padding-left: 1.2em;
  font-size: 17px;
  font-weight: 500;
  border-radius: 0.9em;
  border: none;
  letter-spacing: 0.05em;
  display: flex;
  align-items: center;
  box-shadow: inset 0 0 1.6em -0.6em var(--darker-light-tangelo);
  overflow: hidden;
  position: relative;
  width: 200px;
  height: 2.8em;
  padding-right: 3.3em;
  cursor: pointer;

  span {
    font-weight: 600;
    font-family: Montserrat;
  }
}

.cssbuttons-io-button .icon {
  background: white;
  margin-left: 1em;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2.2em;
  width: 2.2em;
  border-radius: 0.7em;
  box-shadow: 0.1em 0.1em 0.6em 0.2em var(--very-light-tangelo);
  right: 0.3em;
  transition: all 0.3s;
}

.cssbuttons-io-button:hover .icon {
  width: calc(100% - 0.6em);
}

.cssbuttons-io-button .icon svg {
  width: 1.1em;
  transition: transform 0.3s;
  color: var(--very-light-tangelo);
}

.cssbuttons-io-button:hover .icon svg {
  transform: translateX(0.1em);
}

.cssbuttons-io-button:active .icon {
  transform: scale(0.95);
}
</style>
