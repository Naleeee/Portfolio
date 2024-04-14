<script setup lang="ts">
import EarthGlobe from '@/assets/icons/EarthGlobe.svg';
import ModernJoystick from '@/assets/icons/ModernJoystick.svg';
import MusicCd from '@/assets/icons/MusicCd.svg';
</script>

<template>
  <main>
    <div class="about-container">
      <div class="about-me-container">
        <div class="about-me-content">
          <Transition name="fade" appear>
            <img src="/src/assets/images/BlossomLeft.jpg" alt="Profile picture" />
          </Transition>
          <div class="about-me-presentation">
            <h1 class="title">About me</h1>
            <p class="section-text">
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
        <div class="about-me-sub-section">
          <p class="section-text">
            Nowadays, I'm fascinated by the almost infinite
            <span class="highlighted">possibilities</span> that technology offers. I love working on
            great projects that have a real impact on society and I'm always ready to discover new
            and exciting horizons.
          </p>
        </div>
      </div>
      <div class="about-hobbies-container">
        <div class="about-hobbies-header">
          <p class="title">Outside work, I'm a ...</p>
          <div class="horizontal-separator" />
        </div>
        <div class="about-hobbies-list">
          <div class="about-hobby-section">
            <div class="header">
              <MusicCd />
              <p class="title">Music fan</p>
            </div>
            <p class="section-text">
              I find the amount of <span class="highlighted">emotion</span> that music can convey
              fascinating and the <span class="highlighted">diversity</span> of styles that make up
              this great art. I'm always keen to <span class="highlighted">discover</span> new
              artists and their worlds. <br />
              My favorite music band are the <span class="highlighted">Twenty One Pilots</span>, I
              find their universe so complete. The themes they tackle are really powerful and the
              emotions they convey very touching. I can't wait classfor their next album!
            </p>
          </div>
          <Transition name="fade" appear>
            <div class="about-hobby-illustration">
              <img
                src="/src/assets/images/TwentyOnePilots.png"
                alt="Twenty One Pilots illustration" />
            </div>
          </Transition>
          <div class="about-hobby-section">
            <div class="header">
              <EarthGlobe height="64px" />
              <p class="title">Traveler</p>
            </div>
            <p class="section-text">
              I've been lucky enough to <span class="highlighted">travel</span> to a number of
              countries, including South Korea, where I spent an exchange year at Keimyung
              University. I've also visited Sweden, Cyprus, the Azores archipelago and England on
              several occasions. <br />
              I like to think that this has given me the ability to
              <span class="highlighted">adapt</span> and boosted my
              <span class="highlighted">curiosity</span> about the unknown.
            </p>
          </div>
          <div class="about-hobby-section">
            <div class="header">
              <ModernJoystick />
              <p class="title">Gamer</p>
            </div>
            <p class="section-text">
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

<style lang="scss">
.about-container {
  display: flex;
  flex-direction: column;
  gap: 100px;
  padding: 50px 20px 50px 20px;
}

.about-me-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 50px;
}

.about-me-content {
  display: flex;
  gap: 30px;
  flex-direction: column;
  align-items: center;

  img {
    width: 300px;
    height: 300px;
    border-radius: 50%;
    object-fit: cover;
    min-width: 100px;
    box-shadow: 0px 0px 50px rgba(0, 0, 0, 0.4);
  }
}

.about-me-presentation {
  display: flex;
  flex-direction: column;
  gap: 20px;

  .title {
    font-weight: 600;
    font-size: 26px;
    color: black;
    font-family: Montserrat;
  }
}

.about-me-sub-section {
  display: flex;
}

.about-hobbies-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
}

.about-hobbies-header {
  display: flex;
  flex-direction: column;
  width: 100%;

  .title {
    font-weight: 500;
    font-size: 26px;
    font-family: Montserrat;
    color: var(--black);
  }
}

.about-hobbies-list {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 50px;
  justify-content: center;

  .header {
    display: flex;
    flex-direction: row;
    gap: 30px;
    align-items: center;

    .title {
      font-weight: 600;
      font-size: 20px;
      font-family: Montserrat;
      color: var(--black);
    }
  }
}

.about-hobby-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.about-hobby-illustration {
  display: inline-block;
  width: fit-content;

  img {
    max-width: 100%;
    height: auto;
    border-radius: 20px;
    box-shadow: 0px 0px 50px rgba(0, 0, 0, 0.4);
  }
}

@media (min-width: 1401px) {
  .about-container {
    padding-top: 100px;
  }

  .about-me-content {
    gap: 100px;
    flex-direction: row;
    align-items: flex-start;

    img {
      width: 450px;
      height: 450px;
    }
  }

  .about-me-presentation {
    width: 770px;

    .title {
      font-size: 40px;
    }
  }

  .about-me-sub-section {
    max-width: 1320px;
    padding: 0px 50px 0px 50px;
  }

  .about-hobbies-header {
    width: 1320px;

    .title {
      font-size: 24px;
    }
  }

  .about-hobbies-list {
    gap: 100px;

    .header .title {
      font-size: 30px;
    }
  }

  .about-hobby-section {
    max-width: 610px;
    flex: 1 0 30%;
  }

  .about-hobby-illustration {
    width: 610px;
  }
}

@media screen and (min-width: 769px) and (max-width: 1400px) {
  .about-container {
    padding-top: 50px;
  }

  .about-me-content {
    flex-direction: row;

    img {
      width: 300px;
      height: 300px;
    }
  }

  .about-me-presentation {
    max-width: 419px;
  }

  .about-me-sub-section {
    max-width: 749px;
    padding: 0px 50px 0px 50px;
  }

  .about-hobbies-header {
    max-width: 749px;
  }

  .about-hobbies-list {
    gap: 100px;
  }

  .about-hobby-section {
    max-width: 749px;
  }

  .about-hobby-illustration {
    min-width: 749px;
  }
}
</style>
