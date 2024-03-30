<script setup lang="ts">
import { onMounted, defineProps } from 'vue'
import { useRouter } from 'vue-router'
import type { Router } from 'vue-router'

// Component props
interface ImageComponentProps {
	title: string
	description: string
	projectPage: string
	imagePath: string
	imageAlt?: string
}

defineProps<ImageComponentProps>()

// Get the router element on load
let router: Router

onMounted(() => {
	router = useRouter()
})

// Go to project page handler
const redirectToProjectPage = (projectPage: string) => {
	if (router) {
		switch (projectPage) {
			case 'flare':
				router.push('/flare')
				break
			case 'about':
				router.push({ name: 'about' })
				break
			default:
				console.error('Invalid projectPage parameter', projectPage)
				break
		}
	} else {
		console.error('Router instance not available')
	}
}
</script>

<template>
	<div class="projectContainer" @click="redirectToProjectPage(projectPage)">
		<div class="projectIllustrationContainer">
			<img class="projectIllustrationImage" :src="`/${imagePath}.jpg`" :alt="`${imageAlt}`" />
		</div>
		<div class="projectDetails">
			<p class="projectTitle">{{ title }}</p>
			<p class="projectDescription">{{ description }}</p>
		</div>
	</div>
</template>

<style>
.projectContainer {
	display: flex;
	flex-direction: column;
	height: 500px;
	justify-content: center;
	gap: 20px;
}

.projectIllustrationContainer {
	display: flex;
	background-color: var(--primary-color);
	justify-content: center;
	height: 384px;
	border-radius: 20px;
	padding: 80px;
}

.projectIllustrationImage {
	object-fit: contain;
	height: 224px;
}

.projectDetails {
	display: flex;
	flex-direction: column-reverse;
	justify-content: flex-end;
	height: 96px;
	padding: 0px 20px;
}

.projectTitle {
	font-weight: 600;
	font-size: 35px;
	font-family: Momcake;
	color: var(--black);
}

.projectDescription {
	flex-grow: 1;
	font-size: 25px;
	font-family: Momcake;
	color: var(--independance);
}

@media (min-width: 1401px) {
	.projectIllustrationContainer {
		height: 440px;
	}

	.projectIllustrationImage {
		height: 280px;
	}

	.projectDetails {
		height: 66px;
		flex-direction: column;
		align-items: center;
	}

	.projectTitle {
		font-size: 38px;
		font-family: Momcake;
	}

	.projectDescription {
		text-align: end;
		font-size: 32px;
	}
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
	.projectIllustrationContainer {
		height: 440px;
	}

	.projectIllustrationImage {
		height: 280px;
	}

	.projectDetails {
		height: 66px;
		flex-direction: column;
		align-items: center;
	}

	.projectTitle {
		font-size: 38px;
		font-family: Momcake;
	}

	.projectDescription {
		text-align: end;
		font-size: 32px;
	}
}
</style>
