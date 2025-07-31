<script setup lang="ts">
import BlossomLeft from "@/assets/images/BlossomLeft.jpg";
import PassionSection from "@/components/about/PassionSection.vue";

import MusicCd from "@/assets/icons/MusicCd.svg?url";
import EarthGlobe from "@/assets/icons/EarthGlobe.svg?url";
import ModernJoystick from "@/assets/icons/ModernJoystick.svg?url";
import TopIllustration from "@/assets/images/TwentyOnePilots.png";
</script>

<template>
  <div class="flex h-full flex-col gap-6 px-[10vw] py-8 md:px-[15vw]">
    <div class="flex flex-col gap-6 md:gap-12">
      <div class="flex flex-col items-center justify-center gap-4 md:flex-row md:gap-20">
        <img
          class="h-48 w-48 rounded-full object-cover md:h-[300px] md:w-[300px]"
          :src="BlossomLeft"
          alt="About View Image"
        />

        <div class="flex w-full max-w-3xl flex-col gap-4">
          <h1 class="text-3xl font-bold">About me</h1>
          <p class="text-justify">
            My name is Nathan. I'm a French <span class="font-bold">developer</span> currently studying at Epitech
            Technology. <br /><br />
            My passion for <span class="font-bold">technology</span> and
            <span class="font-bold">computing</span> started at a very young age and intensified during my high school
            years. I was able to discover fascinating tools such as programming, voice recognition and 3D modelling, by
            creating a voice-activated piece l of furniture. <br /><br />
            I then developed a <span class="font-bold">passion</span> for the vast world of programming during my
            studies, moving on to low-level programming, the web and DevOps.
          </p>
        </div>
      </div>
      <p class="text-justify">
        Nowadays, I'm fascinated by the almost infinite <span class="font-bold">possibilities</span> that technology
        offers. I love working on great projects that have a real impact on society and I'm always ready to discover new
        and exciting horizons.
      </p>
    </div>
    <h1 class="text-2xl font-bold underline">Outside work, I'm a ...</h1>
    <div class="flex flex-col gap-6">
      <div class="flex w-full flex-col gap-6 md:flex-row">
        <PassionSection title="Music fan" :imagePath="MusicCd">
          <p class="text-justify">
            I find the amount of <span class="font-bold">emotion</span> that music can convey fascinating and the
            <span class="font-bold">diversity</span> of styles that make up this great art. I'm always keen to
            <span class="font-bold">discover</span>
            new artists and their worlds. My favorite music band are the
            <span class="font-bold">Twenty One Pilots</span>, I find their universe so complete. The themes they tackle
            are really powerful and the emotions they convey very touching. I can't wait classfor their next album!
          </p>
        </PassionSection>
        <img :src="TopIllustration" alt="Twenty One Pilots illustration" class="rounded-lg shadow-2xl md:w-[50%]" />
      </div>
      <div class="flex w-full flex-col gap-6 md:flex-row">
        <PassionSection title="Traveler" :imagePath="EarthGlobe">
          <p class="text-justify">
            I've been lucky enough to <span class="font-bold">travel</span> a number of countries, including South
            Korea, where I spent an exchange year at Keimyung University. I've also visited Sweden, Cyprus, the Azores
            archipelago and England on several occasions. I like to think that this has given me the ability to
            <span class="font-bold">adapt</span> and boosted my <span class="font-bold">curiosity</span> about the
            unknown.
          </p>
        </PassionSection>
        <PassionSection title="Gamer" :imagePath="ModernJoystick">
          <p class="text-justify">
            Passionate about video games since a very young age, I love spending time with friends
            <span class="font-bold">exploring</span> beautiful environments or finding the most
            <span class="font-bold">original</span> way to achieve my goal. I really enjoy strategy games like
            Hearthstone, playing as part of a <span class="font-bold">team</span> in Overwatch, exploring the world of
            Red Dead Redemption 2 or admiring the relationship with the player in Undertale.
          </p>
        </PassionSection>
      </div>
    </div>
  </div>
</template>
