<script setup lang="ts">
import ContactButtonComponent from './ContactButtonComponent.vue';
import useClickOutside from '../composables/useClickOutside.ts';
import { ref } from 'vue';

const isActive = ref(false);
const componentRef = ref();
const excludeRef = ref();

useClickOutside(
  componentRef,
  () => {
    isActive.value = false;
  },
  excludeRef,
);
const toggleBurgerMenuState = () => {
  isActive.value = !isActive.value;
};

function OpenDefaultMailApp() {
  toggleBurgerMenuState();
  window.location.href = 'mailto:nthn.lemale@gmail.com?subject=Test%20subject&body=Test%message';
}
</script>

<template>
  <div class="headerContainer">
    <div class="headerContent" ref="excludeRef">
      <p>Nathan LEMALE</p>
      <div class="headerLinksContainer">
        <router-link to="/" class="headerLink">Home</router-link>
        <router-link to="/about" class="headerLink">About</router-link>
        <a
          href="../../public/Files/CV_Nathan_Lemale.pdf"
          download="CV Nathan LEMALE"
          class="headerLink"
          >Resume</a
        >
        <ContactButtonComponent />
      </div>
      <div class="burgerMenuContainer">
        <button
          @click="toggleBurgerMenuState"
          :class="{ hamburger: true, 'hamburger--collapse': true, 'is-active': isActive }"
          type="button"
        >
          <span class="hamburger-box">
            <span class="hamburger-inner"></span>
          </span>
        </button>

        <div ref="componentRef" class="menu-links" :class="{ 'is-active': isActive }">
          <ul>
            <router-link to="/" @click="toggleBurgerMenuState" class="headerLink">Home</router-link>

            <router-link to="/about" @click="toggleBurgerMenuState" class="headerLink"
              >About</router-link
            >
            <a
              href="../../public/Files/CV_Nathan_Lemale.pdf"
              download="CV Nathan LEMALE"
              class="headerLink"
              @click="toggleBurgerMenuState"
              >Resume</a
            >
            <a href="#" @click="OpenDefaultMailApp" class="headerLink">Contact me</a>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.headerContainer {
  display: flex;
  justify-content: center;
  width: 100%;
  min-height: 80px;
  border-bottom: 1px solid black;
  background-color: var(--white);
}

.headerContent {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  gap: 50px;
}

.headerLinksContainer {
  display: flex;
  flex-grow: 1;
  justify-content: flex-end;
  align-items: center;
  gap: 50px;
}

.headerLink {
  color: var(--independance);
  text-decoration: none;
  font-size: 18px;
  border: none;
  background: none;
  font-weight: 400;
  font-family: Montserrat;
}

.headerLink::before {
  margin-left: auto;
}

.headerLink::after,
.headerLink::before {
  content: '';
  width: 0%;
  height: 2px;
  background: var(--very-light-tangelo);
  display: block;
  transition: 0.5s;
}

.headerLink:hover::after,
.headerLink:hover::before {
  width: 100%;
}

.burgerMenuContainer {
  display: none;
}

@media (min-width: 1401px) {
  .headerContent {
    width: 1321px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .headerContent {
    width: 729px;
  }

  .headerLinksContainer {
    gap: 30px;
  }

  .headerLink {
    font-size: 14px;
  }
}

@media (max-width: 768px) {
  .headerContainer {
    min-height: 60px;
  }

  .headerContent {
    flex-grow: 1;
    padding: 0 20px;
  }

  .headerLinksContainer {
    display: none;
  }

  .headerLink {
    font-size: 16px;
  }

  .burgerMenuContainer {
    display: flex;
    flex-grow: 1;
    justify-content: flex-end;
  }

  .menu-links {
    position: fixed;
    top: 0;
    right: 0;
    height: 100%;
    width: 250px; /* Adjust width as needed */
    background-color: var(--white); /* Adjust background color as needed */
    box-shadow: -2px 0 5px rgba(0, 0, 0, 0.1); /* Optional: Add box shadow for a nicer effect */
    transform: translateX(100%);
    transition: transform 0.3s ease-out; /* Transition for smooth sliding animation */
  }

  .menu-links ul {
    display: flex;
    flex-direction: column;
    gap: 10px;
    list-style: none;
    padding: 20px;
    margin: 0;
  }

  .menu-links ul li {
    margin-bottom: 10px;
  }

  .menu-links.is-active {
    transform: translateX(0);
  }
}
</style>
