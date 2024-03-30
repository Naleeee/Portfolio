<script setup lang="ts">
function OpenDefaultMailApp() {
	window.location.href = 'mailto:nthn.lemale@gmail.com?subject=Test%20subject&body=Test%message'
}
</script>

<template>
	<button v-on:click="OpenDefaultMailApp" class="contactButtonContainer full-rounded">
		<span>Contact me</span>
		<div class="border full-rounded"></div>
	</button>
</template>

<style>
.contactButtonContainer {
	position: relative;
	width: 200px;
	padding: 0.8em 1.9em 0.8em 1.9em;
	border: none;
	background: var(--very-light-tangelo);
	transition: all 0.1s linear;
	box-shadow: 0 0.4em 1em rgba(0, 0, 0, 0.1);
}

.contactButtonContainer:active {
	transform: scale(0.95);
}

.contactButtonContainer span {
	color: var(--white);
	font-family: 'Montserrat';
	font-weight: 600;
	font-size: 20px;
	text-transform: capitalize;
}

.contactButtonContainer .border {
	position: absolute;
	border: 0.2em solid var(--very-light-tangelo);
	transition: all 0.3s 0.08s linear;
	top: 50%;
	left: 50%;
	width: 100%;
	height: 100%;
	transform: translate(-50%, -50%);
}

.contactButtonContainer:hover .border {
	display: block;
	width: 108%;
	height: 125%;
}

.full-rounded {
	border-radius: 2em;
}

@media (min-width: 1401px) {
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
	.contactButtonContainer {
		width: 140px;
	}

	.contactButtonContainer span {
		font-size: 14px;
	}
}

@media (max-width: 768px) {
}
</style>
