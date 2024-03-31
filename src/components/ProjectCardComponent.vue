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
			case 'medali':
				router.push('/medali')
				break
			case 'flare':
				router.push('/flare')
				break
			case 'area21':
				router.push('/area21')
				break
			case 'dotfiles':
				router.push('/dotfiles')
				break
			case 'bomberman':
				router.push('/bomberman')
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
			<img
				class="projectIllustrationImage"
				:src="`/Projects/${imagePath}.png`"
				:alt="`${imageAlt}`"
			/>
		</div>
		<div class="projectDetails">
			<p class="projectDescription">{{ description }}</p>
			<p class="projectTitle">{{ title }}</p>
		</div>
	</div>
</template>

<style>
.projectContainer {
	display: flex;
	flex-direction: column;
	height: 500px;
	justify-content: center;
	width: 100%;
}

.projectIllustrationContainer {
	display: flex;
	background-color: var(--primary-color);
	justify-content: center;
	height: 440px;
	border-radius: 20px;
	padding: 80px;
}

.projectIllustrationImage {
	width: 100%;
	height: 100%;
	object-fit: contain;
	height: 260px;
}

.projectDetails {
	display: flex;
	flex-direction: column;
	justify-content: flex-end;
	align-items: flex-start;
	height: 60px;
	padding: 0px 20px;
}

.projectTitle {
	font-weight: 600;
	font-size: 35px;
	font-family: Momcake;
	color: var(--black);
}

.projectDescription {
	font-size: 20px;
	font-family: Momcake;
	color: var(--independance);
}

@media (min-width: 1401px) {
	.projectIllustrationContainer {
		height: 433px;
	}

	.projectIllustrationImage {
		height: 253px;
	}

	.projectDetails {
		height: 77px;
	}

	.projectTitle {
		font-size: 40px;
	}

	.projectDescription {
		font-size: 30px;
	}
}
</style>
