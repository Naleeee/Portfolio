<script setup lang="ts">
import { ref } from 'vue'
import { IconChevronDown } from '@tabler/icons-vue'
import ContactButtonComponent from '../components/ContactButtonComponent.vue'

// Global container
const homeContainerClass = ref('homeContainer')

// Me
const homeMeContainerClass = ref('homeMeContainer')
const homeMeContentClass = ref('homeMeContent')
const homeMeIllustrationClass = ref('homeMeIllustration')
const homeMeIllustrationImageClass = ref('homeMeIllustrationImage')
const homeMePresentationClass = ref('homeMePresentation')
const homeMePresentationTitleClass = ref('homeMePresenrationTitle')
const homeMePresentationPrimaryTextClass = ref('homeMePresentationPrimaryText')
const homeMePresentationSecondaryTextClass = ref('homeMePresentationSecondaryText')
const homeMeSubSectionClass = ref('homeMeSubSection')

// Projects
const homeWorkContainerClass = ref('homeWorkContainer')
const homeWorkHeaderClass = ref('homeWorkHeader')
const homeWorkTitleClass = ref('homeWorkTitle')

// Variables
const projectsList = ref<null | HTMLDivElement>(null)

// Methods
function scrollToProjectsList() {
	if (projectsList.value != null) {
		projectsList.value.scrollIntoView({ behavior: 'smooth' })
	}
}
</script>

<template>
	<main>
		<div :class="homeContainerClass">
			<div :class="homeMeContainerClass">
				<div :class="homeMeContentClass">
					<div :class="homeMeIllustrationClass">
						<img
							:class="homeMeIllustrationImageClass"
							src="../assets/images/ProfilePicture.jpg"
							alt="SelfPicture"
						/>
					</div>
					<div :class="homeMePresentationClass">
						<p :class="homeMePresentationTitleClass">Hey there, I'm Nathan &#128075;</p>
						<div class="horizontalSeparator" />
						<p :class="homeMePresentationPrimaryTextClass">
							I'm a passionate <span class="highlighted">developer</span>, always on the lookout for
							a <span class="highlighted">new discovery</span>.
						</p>
						<p :class="homeMePresentationSecondaryTextClass">
							Currently studying at Epitech and exchange student at Keimyung University in South
							Korea.
						</p>
						<ContactButtonComponent style="margin-top: 50px" />
					</div>
				</div>
				<div :class="homeMeSubSectionClass">
					<IconChevronDown
						color="var(--independance)"
						:size="100"
						stroke-width="0.5"
						@click="scrollToProjectsList"
					/>
				</div>
			</div>
			<div :class="homeWorkContainerClass" ref="projectsList" style="height: 1000px">
				<div :class="homeWorkHeaderClass">
					<p :class="homeWorkTitleClass">Discover my work</p>
				</div>
			</div>
		</div>
	</main>
</template>

<style>
.homeContainer {
	display: flex;
	flex-direction: column;
	gap: 100px;
	width: 100vw;
}

.homeMeContainer {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 50px;
	padding: 50px 20px;
	background-color: var(--dark-white);
}

.homeMeContent {
	display: flex;
	gap: 30px;
	flex-direction: column;
	align-items: center;
	flex-grow: 1;
}

.homeMeIllustration {
	display: flex;
	width: 344px;
	height: 344px;
}

.homeMeIllustrationImage {
	border-radius: 10%;
	object-fit: cover;
}

.homeMePresentation {
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	gap: 20px;
}

.homeMePresenrationTitle {
	font-weight: 600;
	font-size: 40px;
	color: black;
	font-family: Montserrat;
}

.homeMePresentationPrimaryText {
	font-size: 24px;
	line-height: 28px;
	color: black;
	font-family: Montserrat;
}

.homeMePresentationSecondaryText {
	font-size: 16px;
	color: black;
	font-family: Montserrat;
}

.homeMeSubSection {
	display: flex;
}

.homeWorkContainer {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 50px 20px;
	gap: 70px;
}

.homeWorkHeader {
	display: flex;
	flex-direction: column;
	width: 100%;
}

.homeWorkTitle {
	font-weight: 500;
	font-size: 64px;
	font-family: Momcake;
	color: var(--black);
}

@media (min-width: 1401px) {
	.homeMeContainer {
		height: 100vh;
	}

	.homeMeContent {
		gap: 150px;
		padding-top: 100px;
		flex-direction: row-reverse;
		align-items: flex-start;
	}

	.homeMeIllustration {
		width: 550px;
		height: 550px;
	}

	.homeMePresentation {
		width: 620px;
	}

	.homeMeSubSection {
		max-width: 1320px;
		padding: 0px 50px;
	}

	.homeWorkContainer {
		padding: 100px 0px;
	}
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
	.homeMeContainer {
		height: 100vh;
	}
	.homeMeContent {
		padding: 100px 0px;
		flex-direction: row-reverse;
	}

	.homeMeIllustration {
		width: 350px;
		height: 350px;
	}

	.homeMePresentation {
		max-width: 368px;
	}

	.homeMeSubSection {
		max-width: 749px;
		padding: 0px 50px;
	}

	.homeWorkContainer {
		padding: 100px 0px;
	}

	.homeWorkHeader {
		max-width: 749px;
	}
}

@media (max-width: 768px) {
	.homeMeIllustrationImage {
		object-fit: cover;
		min-width: 100px;
		width: 100%;
		height: auto;
		display: block;
		margin: 0 auto;
	}
}
</style>
