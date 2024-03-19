<script setup lang="ts">
import { ref } from 'vue'
import { IconChevronDown } from '@tabler/icons-vue'
import ContactButtonComponent from '../components/ContactButtonComponent.vue'

// Introduction containers
const introductionContainerClass = ref('introductionContainer')
const contentContainerClass = ref('contentContainer')
const presentationContainerClass = ref('presentationContainer')
const nextSectionContainerClass = ref('nextSectionContainer')
const callToActionContainerClass = ref('callToActionContainer')
const introductionIllustrationClass = ref('introductionIllustration')

// Introduction texts
const presentationTitleClass = ref('presentationTitle')
const quoteTextClass = ref('quoteText')
const currentSituationTextClass = ref('currentSituationText')

const tempButtonClass = ref('tempButton')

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
		<div :class="introductionContainerClass">
			<div :class="contentContainerClass">
				<div :class="presentationContainerClass">
					<p :class="presentationTitleClass">Hey there, I'm Nathan &#128075;</p>
					<div class="horizontalSeparator" />
					<p :class="quoteTextClass">
						I'm a passionate <span class="highlighted">developer</span>, always on the lookout for a
						<span class="highlighted">new discovery</span>.
					</p>
					<p :class="currentSituationTextClass">
						Currently studying at Epitech and exchange student at Keimyung University in South
						Korea.
					</p>
					<div :class="callToActionContainerClass">
						<ContactButtonComponent />
					</div>
				</div>
				<div :class="introductionIllustrationClass"></div>
			</div>
			<div :class="nextSectionContainerClass">
				<IconChevronDown
					color="var(--independance)"
					:size="100"
					stroke-width="0.5"
					@click="scrollToProjectsList"
				/>
			</div>
		</div>
		<div ref="projectsList" style="height: 1000px">
			<h1>Work</h1>
		</div>
	</main>
</template>

<style>
.introductionContainer {
	display: flex;
	flex-direction: column;
	background-color: var(--dark-white);
}

.contentContainer {
	display: flex;
	flex-grow: 1;
}

.presentationContainer {
	display: flex;
	justify-content: flex-start;
	flex-direction: column;
	gap: 15px;
}

.callToActionContainer {
	display: flex;
	flex-direction: row;
	justify-content: flex-start;
	margin-top: 50px;
}

.tempButton {
	background-color: var(--independance);
	width: 250px;
	height: 60px;
}

.introductionIllustration {
	background-color: #d9d9d9;
}

.nextSectionContainer {
	display: flex;
	justify-content: center;
	background-color: var(--dark-white);
}

/* Texts */
.presentationTitle {
	font-weight: 600;
	font-size: 40px;
	color: black;
}

.quoteText {
	color: var(--black);
	font-size: 24px;
}

.currentSituationText {
	color: var(--independance);
	font-size: 16px;
}

@media (min-width: 1420px) {
	.introductionContainer {
		height: 100vh;
		padding-top: 200px;
	}

	.contentContainer {
		gap: 150px;
		justify-content: center;
	}

	.presentationContainer {
		width: 620px;
	}

	.introductionIllustration {
		width: 550px;
		height: 550px;
	}
}

@media screen and (min-width: 1100px) and (max-width: 1420px) {
	.introductionContainer {
		height: 100vh;
		padding-top: 200px;
	}

	.contentContainer {
		gap: 100px;
		justify-content: center;
	}

	.presentationContainer {
		width: 620px;
	}

	.introductionIllustration {
		width: 350px;
		height: 350px;
	}
}

@media (max-width: 1100px) {
	.introductionContainer {
		height: 100vh;
		padding: 50px 20px 20px 20px;
	}

	.contentContainer {
		gap: 30px;
		flex-direction: column;
	}

	.presentationContainer {
		padding: 0 4vw;
	}

	.callToActionContainer {
		margin-top: 10px;
	}

	.introductionIllustration {
		width: 100%;
		height: 100%;
	}

	.tempButton {
		width: 150px;
		height: 50px;
	}

	.nextSectionContainer {
		display: none;
	}

	.presentationTitle {
		font-size: 30px;
	}

	.quoteText {
		font-size: 18px;
	}

	.currentSituationText {
		font-size: 12px;
	}
}
</style>
