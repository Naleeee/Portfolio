<script setup lang="ts"></script>

<template>
  <main>
    <div class="aboutContainer">
      <div class="aboutMeContainer">
        <div class="aboutMeContent">
          <div class="aboutMeIllustration">
            <img
              class="aboutMeIllustrationImage"
              src="../assets/images/ProfilePicture.jpg"
              alt="SelfPicture"
            />
          </div>
          <div class="aboutMePresentation">
            <p class="aboutMePresentationTitle">About me</p>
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
        <div class="aboutMeSubSection">
          <p class="sectionText">
            Nowadays, I'm fascinated by the almost infinite
            <span class="highlighted">possibilities</span> that technology offers. I love working on
            great projects that have a real impact on society and I'm always ready to discover new
            and exciting horizons.
          </p>
        </div>
      </div>
      <div class="aboutHobbiesContainer">
        <div class="aboutHobbiesHeader">
          <p class="aboutHobbiesTitle">Outside work, I'm a ...</p>
          <div class="horizontalSeparator" />
        </div>
        <div class="aboutHobbiesList">
          <div class="aboutHobbySection">
            <div class="aboutHobbyHeader">
              <img src="../assets/icons/MusicCd.svg" width="50" />
              <p class="aboutHobbyHeaderTitle">Music fan</p>
            </div>
            <p class="sectionText">
              I find the amount of <span class="highlighted">emotion</span> that music can convey
              fascinating and the <span class="highlighted">diversity</span> of styles that make up
              this great art. I'm always keen to <span class="highlighted">discover</span> new
              artists and their worlds. <br />
              My favorite music band are the <span class="highlighted">Twenty One Pilots</span>, I
              find their universe so complete. The themes they tackle are really powerful and the
              emotions they convey very touching. I can't wait classfor their next album!
            </p>
          </div>
          <div class="aboutHobbyIllustration">
            <img src="../assets/images/TwentyOnePilots.png" alt="Twenty One Pilots illustration" />
          </div>
          <div class="aboutHobbySection">
            <div class="aboutHobbyHeader">
              <img src="../assets/icons/EarthGlobe.svg" width="50" />
              <p class="aboutHobbyHeaderTitle">Traveler</p>
            </div>
            <p class="sectionText">
              I've been lucky enough to <span class="highlighted">travel</span> to a number of
              countries, including South Korea, where I spent an exchange year at Keimyung
              University. I've also visited Sweden, Cyprus, the Azores archipelago and England on
              several occasions. <br />
              I like to think that this has given me the ability to
              <span class="highlighted">adapt</span> and boosted my
              <span class="highlighted">curiosity</span> about the unknown.
            </p>
          </div>
          <div class="aboutHobbySection">
            <div class="aboutHobbyHeader">
              <img src="../assets/icons/ModernJoystick.svg" width="50" />
              <p class="aboutHobbyHeaderTitle">Gamer</p>
            </div>
            <p class="sectionText">
              Passionate about video games since a very young age, I love spending time with friends
              <span class="highlighted">exploring</span> beautiful environments or finding the most
              <span class="highlighted">original</span> way to achieve my goal. <br />
              I really enjoy strategy games like Hearthstone, playing as part of a
              <span class="highlighted">team</span> in Overwatch, exploring the world of Red Dead
              Redemption 2 or admiring the relationship with the player in Undertale.
            </p>
          </div>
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
  padding: 50px 20px 50px 20px;
}

.aboutMeContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 50px;
}

.aboutMeContent {
  display: flex;
  gap: 30px;
  flex-direction: column;
  align-items: center;
}

.aboutMeIllustration {
  display: flex;
  width: 300px;
  height: 300px;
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

.aboutMePresentationTitle {
  font-weight: 600;
  font-size: 26px;
  color: black;
  font-family: Montserrat;
}

.aboutMeSubSection {
  display: flex;
}

.aboutHobbiesContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
}

.aboutHobbiesHeader {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.aboutHobbiesTitle {
  font-weight: 500;
  font-size: 26px;
  font-family: Montserrat;
  color: var(--black);
}

.aboutHobbiesList {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 50px;
  justify-content: center;
}

.aboutHobbySection {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.aboutHobbyIllustration {
  display: inline-block;
  width: fit-content;
  img {
    max-width: 100%;
    height: auto;
    border-radius: 20px;
  }
}

.aboutHobbyHeader {
  display: flex;
  flex-direction: row;
  gap: 30px;
  align-items: center;
}

.aboutHobbyHeaderTitle {
  font-weight: 600;
  font-size: 20px;
  font-family: Montserrat;
  color: var(--black);
}

@media (min-width: 1401px) {
  .aboutContainer {
    padding-top: 100px;
  }

  .aboutMeContent {
    gap: 100px;
    flex-direction: row;
    align-items: flex-start;
  }

  .aboutMeIllustration {
    width: 450px;
    height: 450px;
  }

  .aboutMePresentation {
    width: 770px;
  }

  .aboutMePresentationTitle {
    font-size: 40px;
  }

  .aboutMeSubSection {
    max-width: 1320px;
    padding: 0px 50px 0px 50px;
  }

  .aboutHobbiesTitle {
    font-size: 30px;
  }

  .aboutHobbiesHeader {
    width: 1320px;
  }

  .aboutHobbiesList {
    gap: 100px;
  }

  .aboutHobbyHeaderTitle {
    font-size: 24px;
  }
  .aboutHobbySection {
    max-width: 610px;
    flex: 1 0 30%;
  }

  .aboutHobbyIllustration {
    width: 610px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .aboutContainer {
    padding-top: 50px;
  }

  .aboutMeContent {
    flex-direction: row;
  }

  .aboutMeIllustration {
    width: 300px;
    height: 300px;
  }

  .aboutMePresentation {
    max-width: 419px;
  }

  .aboutMeSubSection {
    max-width: 749px;
    padding: 0px 50px 0px 50px;
  }

  .aboutHobbiesHeader {
    max-width: 749px;
  }

  .aboutHobbiesList {
    gap: 100px;
  }

  .aboutHobbySection {
    max-width: 749px;
  }

  .aboutHobbyIllustration {
    min-width: 749px;
  }
}

@media (max-width: 768px) {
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
