<script setup lang="ts">
import BlossomLeft from "@/assets/images/BlossomLeft.jpg";
</script>

<template>
  <div class="flex h-full flex-col gap-6 px-[10vw] py-8 md:px-[15vw]">
    <div class="flex flex-col items-center justify-center gap-4">
      <img class="h-48 w-48 rounded-full object-cover" :src="BlossomLeft" alt="About View Image" />

      <div class="flex w-full max-w-3xl flex-col gap-4">
        <h1 class="text-3xl font-bold">About me</h1>
        <p class="text-justify">
          My name is Nathan. I'm a French <span class="font-bold">developer</span> currently studying at Epitech
          Technology. <br /><br />
          My passion for <span class="font-bold">technology</span> and <span class="font-bold">computing</span> started
          at a very young age and intensified during my high school years. I was able to discover fascinating tools such
          as programming, voice recognition and 3D modelling, by creating a voice-activated piece l of furniture.
          <br /><br />
          I then developed a <span class="font-bold">passion</span> for the vast world of programming during my studies,
          moving on to low-level programming, the web and DevOps.
        </p>
      </div>
      <p class="text-justify">
        Nowadays, I'm fascinated by the almost infinite <span class="font-bold">possibilities</span> that technology
        offers. I love working on great projects that have a real impact on society and I'm always ready to discover new
        and exciting horizons.
      </p>
    </div>
    <div>
      <h1 class="text-2xl font-bold">Outside work, I'm a ...</h1>
    </div>
  </div>
</template>
