<script setup lang="ts">
import ContactButtonComponent from '@/components/ContactButtonComponent.vue';
import useClickOutside from '@/composables/useClickOutside.ts';
import LogoName from '@/assets/images/LogoName.svg';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const isActive = ref(false);
const componentRef = ref();
const excludeRef = ref();
const router = useRouter();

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
  <div class="header-container">
    <div class="header-content" ref="excludeRef">
      <LogoName @click="router.push('/')" style="cursor: pointer" />
      <div class="header-links-container">
        <router-link to="/" class="header-link">Home</router-link>
        <router-link to="/about" class="header-link">About</router-link>
        <a href="/Public/Files/CV_Nathan_Lemale.pdf" download="CV Nathan LEMALE" class="header-link"
          >Resume</a
        >
        <ContactButtonComponent />
      </div>
      <div class="burger-menu-container">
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
            <router-link to="/" @click="toggleBurgerMenuState" class="header-link"
              >Home</router-link
            >
            <router-link to="/about" @click="toggleBurgerMenuState" class="header-link"
              >About</router-link
            >
            <a
              href="/src/public/Files/CV_Nathan_Lemale.pdf"
              download="CV Nathan LEMALE"
              class="header-link"
              @click="toggleBurgerMenuState"
              >Resume</a
            >
            <a href="#" @click="OpenDefaultMailApp" class="header-link">Contact me</a>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.header-container {
  display: flex;
  justify-content: center;
  width: 100%;
  min-height: 80px;
  border-bottom: 1px solid black;
  background-color: var(--white);
}

.header-content {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  gap: 50px;
}

.header-links-container {
  display: flex;
  flex-grow: 1;
  justify-content: flex-end;
  align-items: center;
  gap: 50px;
}

.header-link {
  color: var(--independance);
  text-decoration: none;
  font-size: 18px;
  border: none;
  background: none;
  font-weight: 400;
  font-family: Montserrat;
}

.header-link::before {
  margin-left: auto;
}

.header-link::after,
.header-link::before {
  content: '';
  width: 0%;
  height: 2px;
  background: var(--very-light-tangelo);
  display: block;
  transition: 0.5s;
}

.header-link:hover::after,
.header-link:hover::before {
  width: 100%;
}

.burger-menu-container {
  display: none;
}

@media (min-width: 1401px) {
  .header-content {
    width: 1321px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .header-content {
    width: 729px;
  }

  .header-links-container {
    gap: 30px;
  }

  .header-link {
    font-size: 14px;
  }
}

@media (max-width: 768px) {
  .header-container {
    min-height: 60px;
  }

  .header-content {
    flex-grow: 1;
    padding: 0 20px;
  }

  .header-links-container {
    display: none;
  }

  .header-link {
    font-size: 16px;
  }

  .burger-menu-container {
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
