<script setup lang="ts">
import { ref } from 'vue'

// Global container
const aboutContainerClass = ref('aboutContainer')

// Me
const aboutMeContainerClass = ref('aboutMeContainer')
const aboutMeContentClass = ref('aboutMeContent')
const aboutMeIllustrationClass = ref('aboutMeIllustration')
const aboutMeIllustrationImageClass = ref('aboutMeIllustrationImage')
const aboutMePresentationClass = ref('aboutMePresentation')
const aboutMePresentationTitleClass = ref('aboutMePresenrationTitle')
const aboutMeSubSectionClass = ref('aboutMeSubSection')

// Hobbies
const aboutHobbiesContainerClass = ref('aboutHobbiesContainer')
const aboutHobbiesHeaderClass = ref('aboutHobbiesHeader')
const aboutHobbiesTitleClass = ref('aboutHobbiesTitle')
const aboutHobbiesListClass = ref('aboutHobbiesList')
const aboutHobbySectionClass = ref('aboutHobbySection')
const aboutHobbyHeaderTitleClass = ref('aboutHobbyHeaderTitle')
const aboutHobbyHeaderClass = ref('aboutHobbyHeader')
</script>

<!-- <div :class="aboutHobbiesContainerClass"> -->
<!-- 	<div :class="aboutHobbiesHeaderClass"> -->
<!-- 		<p :class="aboutHobbiesTitleClass">Outside work, I'm a ...</p> -->
<!-- 		<div class="horizontalSeparator" /> -->
<!-- 	</div> -->
<!-- 	<div :class="aboutHobbiesListClass"> -->
<!-- 		<div :class="aboutHobbySectionClass"> -->
<!-- 			<div :class="aboutHobbyHeaderClass"> -->
<!-- 				<img src="../assets/icons/music-cd.svg" width="50" /> -->
<!-- 				<p :class="aboutHobbyHeaderTitleClass">Music fan</p> -->
<!-- 			</div> -->
<!-- 			<p class="sectionText"> -->
<!-- 				I find the amount of <span class="highlighted">emotion</span> that music can convey -->
<!-- 				fascinating and the <span class="highlighted">diversity</span> of styles that make up -->
<!-- 				this great art. I'm always keen to <span class="highlighted">discover</span> new -->
<!-- 				artists and their worlds. <br /> -->
<!-- 				My favorite music band are the <span class="highlighted">Twenty One Pilots</span>, I -->
<!-- 				find their universe so complete. The themes they tackle are really powerful and the -->
<!-- 				emotions they convey very touching. I can't wait for their next album! -->
<!-- 			</p> -->
<!-- 		</div> -->
<!-- 		<div :class="aboutHobbySectionClass" style="background-color: #d9d9d9"></div> -->
<!-- 		<div :class="aboutHobbySectionClass"> -->
<!-- 			<div :class="aboutHobbyHeaderClass"> -->
<!-- 				<img src="../assets/icons/earth-globe-europe-africa.svg" width="50" /> -->
<!-- 				<p :class="aboutHobbyHeaderTitleClass">Traveler</p> -->
<!-- 			</div> -->
<!-- 			<p class="sectionText"> -->
<!-- 				I've been lucky enough to <span class="highlighted">travel</span> to a number of -->
<!-- 				countries, including South Korea, where I spent an exchange year at Keimyung -->
<!-- 				University. I've also visited Sweden, Cyprus, the Azores archipelago and England on -->
<!-- 				several occasions. <br /> -->
<!-- 				I like to think that this has given me the ability to -->
<!-- 				<span class="highlighted">adapt</span> and boosted my -->
<!-- 				<span class="highlighted">curiosity</span> about the unknown. -->
<!-- 			</p> -->
<!-- 		</div> -->
<!-- 		<div :class="aboutHobbySectionClass"> -->
<!-- 			<div :class="aboutHobbyHeaderClass"> -->
<!-- 				<img src="../assets/icons/modern-joystick.svg" width="50" /> -->
<!-- 				<p :class="aboutHobbyHeaderTitleClass">Gamer</p> -->
<!-- 			</div> -->
<!-- 			<p class="sectionText"> -->
<!-- 				Passionate about video games since a very young age, I love spending time with friends -->
<!-- 				<span class="highlighted">exploring</span> beautiful environments or finding the most -->
<!-- 				<span class="highlighted">original</span> way to achieve my goal. <br /> -->
<!-- 				I really enjoy strategy games like Hearthstone, playing as part of a -->
<!-- 				<span class="highlighted">team</span> in Overwatch, exploring the world of Red Dead -->
<!-- 				Redemption 2 or admiring the relationship with the player in Undertale. -->
<!-- 			</p> -->
<!-- 		</div> -->
<!-- 	</div> -->
<!-- </div> -->
<template>
	<main>
		<div :class="aboutContainerClass">
			<div :class="aboutMeContainerClass">
				<div :class="aboutMeContentClass">
					<div :class="aboutMeIllustrationClass">
						<img
							:class="aboutMeIllustrationImageClass"
							src="../assets/images/ProfilePicture.jpg"
							alt="SelfPicture"
						/>
					</div>
					<div :class="aboutMePresentationClass">
						<p :class="aboutMePresentationTitleClass">About me</p>
						<p class="sectionText">
							My name is Nathan. I'm a French <span class="highlighted">developer</span> currently
							studying at Epitech Technology. <br /><br />
							My passion for <span class="highlighted">technology</span> and
							<span class="highlighted">computing</span> started at a very young age and intensified
							during my high school years. I was able to discover fascinating tools such as
							programming, voice recognition and 3D modelling, by creating a voice-activated piece l
							of furniture. <br /><br />
							I then developed a <span class="highlighted">passion</span> for the vast world of
							programming during my studies, moving on to low-level programming, the web and DevOps.
						</p>
					</div>
				</div>
				<div :class="aboutMeSubSectionClass">
					<p class="sectionText">
						Nowadays, I'm fascinated by the almost infinite
						<span class="highlighted">possibilities</span> that technology offers. I love working on
						great projects that have a real impact on society and I'm always ready to discover new
						and exciting horizons.
					</p>
				</div>
			</div>
		</div>
	</main>
</template>

<style>
.aboutContainer {
	display: flex;
	flex-direction: column;
	gap: 100px;
}

.aboutMeContainer {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 50px;
}

.aboutMeContent {
	display: flex;
}

.aboutMeIllustration {
	display: flex;
}

.aboutMeIllustrationImage {
	border-radius: 50%;
	object-fit: cover;
}

.aboutMePresentation {
	display: flex;
	flex-direction: column;
	gap: 20px;
}

.aboutMePresenrationTitle {
	font-weight: 600;
	font-size: 40px;
	color: black;
	font-family: Montserrat;
}

.aboutMeSubSection {
	display: flex;
}

/* .aboutHobbiesContainer { */
/* 	display: flex; */
/* 	flex-direction: column; */
/* 	align-items: center; */
/* 	gap: 30px; */
/* } */
/**/
/* .aboutHobbiesTitle { */
/* 	font-weight: 500; */
/* 	font-size: 30px; */
/* 	font-family: Montserrat; */
/* 	color: var(--black); */
/* } */
/**/
/* .aboutHobbiesList { */
/* 	display: flex; */
/* 	flex-direction: row; */
/* 	flex-wrap: wrap; */
/* 	gap: 100px; */
/* 	justify-content: center; */
/* } */
/**/
/* .aboutHobbySection { */
/* 	display: flex; */
/* 	flex: 1 0 30%; */
/* 	flex-direction: column; */
/* 	max-width: 610px; */
/* 	gap: 10px; */
/* } */
/**/
/* .aboutHobbyHeader { */
/* 	display: flex; */
/* 	flex-direction: row; */
/* 	gap: 30px; */
/* 	align-items: center; */
/* } */
/**/
/* .aboutHobbyHeaderTitle { */
/* 	font-weight: 600; */
/* 	font-size: 24px; */
/* 	font-family: Montserrat; */
/* 	color: var(--black); */
/* } */

@media (min-width: 1401px) {
	.aboutContainer {
		padding-top: 100px;
	}

	.aboutMeContent {
		gap: 100px;
	}

	.aboutMeIllustration {
		width: 450px;
		height: 450px;
	}

	.aboutMePresentation {
		width: 771px;
	}

	.aboutMeSubSection {
		max-width: 1320px;
		padding: 0px 50px 0px 50px;
	}

	.aboutHobbiesHeader {
		width: 1320px;
	}
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
	.aboutContainer {
		padding-top: 100px;
	}

	.aboutMeContent {
		gap: 30px;
		align-items: center;
	}

	.aboutMeIllustration {
		width: 300px;
		height: 300px;
	}

	.aboutMePresentation {
		width: 419px;
	}

	.aboutMeSubSection {
		max-width: 749px;
		padding: 0px 50px 0px 50px;
	}
}

@media (max-width: 768px) {
	.aboutContainer {
		padding: 50px 20px 50px 20px;
	}

	.aboutMeContent {
		gap: 30px;
		flex-direction: column;
		align-items: center;
	}

	.aboutMeIllustration {
		width: 300px;
		height: 300px;
	}

	.aboutMeIllustrationImage {
		border-radius: 50%;
		object-fit: cover;
		min-width: 100px;
		width: 100%;
		height: auto;
		display: block;
		margin: 0 auto;
	}
}
</style>
