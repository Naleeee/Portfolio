<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from './components/NavBarComponent.vue'
import Footer from './components/FooterComponent.vue'
</script>

<template>
	<NavBar />
	<RouterView />
	<Footer />
</template>
<style>
@font-face {
	font-family: 'Montserrat';
	src:
		local('Montserrat'),
		url('./assets/fonts/Montserrat-VariableFont_wght.ttf') format('truetype');
}
@font-face {
	font-family: 'Momcake';
	src:
		local('Momcake'),
		url('./assets/fonts/Momcake-Thin.otf') format('opentype');
}
</style>
