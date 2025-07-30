<script setup lang="ts">
import BlossomFace from "@/assets/images/BlossomFace.jpg";
</script>
<template>
  <div class="bg-background-200 flex h-[100vh] w-full flex-col items-center justify-start gap-6 px-[10vw] pt-[10vw]">
    <img class="h-auto w-[600px] rounded-xl shadow-2xl" :src="BlossomFace" alt="Hero Image" />
    <div class="flex flex-col gap-4">
      <p class="text-secondary-300 text-3xl font-extrabold uppercase">Hey there, I'm Nathan &#128075;</p>
      <hr class="border-secondary-300 border-t-0.5" />

      <p>
        I'm a passionate <span class="font-bold">fullstack developer</span>, always on the lookout for a
        <span class="font-bold">new discovery</span> !
      </p>
      <p>
        Currently studying at <span class="font-bold">Epitech</span> for my 5th year and working at
        <span class="font-bold">Treefrog Therapeutics</span>.
      </p>
      <p>Favorite technologies:</p>
    </div>
  </div>
</template>
