<script setup lang="ts">
function OpenDefaultMailApp() {
	window.location.href = 'mailto:nthn.lemale@gmail.com?subject=Test%20subject&body=Test%message'
}
</script>

<template>
	<button v-on:click="OpenDefaultMailApp" class="full-rounded">
		<span>Button text</span>
		<div class="border full-rounded"></div>
	</button>
</template>

<style>
button {
	font-size: 16px;
	position: relative;
	margin: auto;
	padding: 0.8em 1.9em 0.8em 1.9em;
	border: none;
	background: var(--very-light-tangelo);
	transition: all 0.1s linear;
	box-shadow: 0 0.4em 1em rgba(0, 0, 0, 0.1);
}

button:active {
	transform: scale(0.95);
}

button span {
	color: #464646;
	font-family: 'MomcakeThin';
	font-weight: 600;
	font-size: 20px;
	text-transform: capitalize;
}

button .border {
	position: absolute;
	border: 0.2em solid var(--very-light-tangelo);
	transition: all 0.3s 0.08s linear;
	top: 50%;
	left: 50%;
	width: 100%;
	height: 100%;
	transform: translate(-50%, -50%);
}

button:hover .border {
	display: block;
	width: 108%;
	height: 125%;
}

.full-rounded {
	border-radius: 2em;
}
</style>
