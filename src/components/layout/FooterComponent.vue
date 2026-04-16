<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="relative overflow-hidden bg-[#45505f] py-12 md:py-10 dark:bg-[#1a1b1e]">
    <div class="page-container relative z-10">
      <!-- Main footer content -->
      <div class="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
        <!-- Left: Name + copyright -->
        <div class="text-center md:text-left">
          <p class="font-momcake !text-text-secondary text-xl font-bold tracking-wide uppercase">Nathan Lemale</p>
          <p class="!text-text-secondary/60 mt-1 text-sm">© {{ currentYear }} — {{ $t("footer.rights") }}</p>
        </div>

        <!-- Right: Navigation links -->
        <nav class="flex flex-wrap items-center justify-center gap-y-2" aria-label="Footer navigation">
          <router-link
            class="!text-text-secondary/80 hover:!text-text-secondary px-3 py-1 text-sm transition-colors"
            to="/"
            >{{ $t("nav.home") }}</router-link
          >
          <span class="bg-primary-400/40 mx-1 inline-block h-[4px] w-[4px] rounded-full" aria-hidden="true"></span>
          <router-link
            class="!text-text-secondary/80 hover:!text-text-secondary px-3 py-1 text-sm transition-colors"
            to="/about"
            >{{ $t("nav.about") }}</router-link
          >
          <span class="bg-primary-400/40 mx-1 inline-block h-[4px] w-[4px] rounded-full" aria-hidden="true"></span>
          <a
            class="!text-text-secondary/80 hover:!text-text-secondary px-3 py-1 text-sm transition-colors"
            href="/CV_EN_Nathan_LEMALE.pdf"
            download="CV Nathan LEMALE.pdf"
            >{{ $t("nav.resume") }}</a
          >
          <span class="bg-primary-400/40 mx-1 inline-block h-[4px] w-[4px] rounded-full" aria-hidden="true"></span>
          <a
            class="!text-text-secondary/80 hover:!text-text-secondary px-3 py-1 text-sm transition-colors"
            href="mailto:nthn.lemale@gmail.com"
            >{{ $t("footer.contact") }}</a
          >
        </nav>
      </div>
    </div>

    <!-- Giant watermark wordmark -->
    <div
      class="pointer-events-none absolute bottom-0 left-0 w-full overflow-hidden text-center select-none"
      aria-hidden="true"
    >
      <p
        class="font-momcake translate-y-[35%] text-[clamp(4rem,15vw,14rem)] leading-none font-bold tracking-wide text-white/[0.04] uppercase"
      >
        Nathan Lemale
      </p>
    </div>
  </footer>
</template>
