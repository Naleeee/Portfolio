<script setup lang="ts"></script>

<template>
	<div class="homeContainer">
		<div class="homeMeContainer">
			<div class="homeMeContent">
				<div class="homeMePresentation">
					<p class="homeMePresentationTitle">FLAAAAAAAAAAAAARE</p>
					<div class="horizontalSeparator" />
				</div>
			</div>
		</div>
	</div>
</template>

<style>
.flareProjectCard {
	--primary-color: var(--flare-primary);
}

.homeContainer {
	display: flex;
	justify-content: center;
	flex-direction: column;
	width: 100%;
}

.homeMeContainer {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10px;
	padding: 50px 20px 0px 20px;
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
	width: 300px;
	height: 300px;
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

.homeMePresentationTitle {
	font-weight: 600;
	font-size: 26px;
	color: black;
	font-family: Montserrat;
}

.homeMePresentationPrimaryText {
	font-size: 18px;
	line-height: 28px;
	color: black;
	font-family: Montserrat;
}

.homeMePresentationSecondaryText {
	font-size: 14px;
	color: black;
	font-family: Montserrat;
}

.homeMeSubSection {
	display: flex;
}

.homeMeContainer {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 10px;

	.homeMeContainer {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
		padding: 50px 20px 0px 20px;
	}

	padding: 50px 20px 0px 20px;
}

.homeWorkContainer {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 0px 20px 50px 20px;
	gap: 70px;
}

.homeWorkHeader {
	display: flex;
	flex-direction: column;
	width: 100%;
}

.homeWorkTitle {
	font-weight: 500;
	font-size: 32px;
	font-family: Momcake;
	color: var(--black);
}

.homeWorkProjectsContainer {
	width: 1320px;
}

@media (min-width: 1401px) {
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

	.homeMePresentationTitle {
		font-size: 40px;
	}

	.homeMePresentationPrimaryText {
		font-size: 24px;
		line-height: 32px;
	}

	.homeMePresentationSecondaryText {
		font-size: 16px;
	}

	.homeMePresentation {
		width: 620px;
	}

	.homeMeSubSection {
		max-width: 1320px;
	}

	.homeWorkContainer {
		padding-top: 50px;
	}

	.homeWorkTitle {
		font-size: 40px;
	}

	.homeWorkHeader {
		max-width: 1320px;
	}
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
	.homeMeContent {
		flex-direction: row-reverse;
	}

	.homeMeIllustration {
		width: 320px;
		height: 320px;
	}

	.homeMePresentation {
		max-width: 368px;
	}

	.homeMeSubSection {
		max-width: 749px;
		padding: 50px 50px;
	}

	.homeWorkContainer {
		padding-top: 50px;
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
