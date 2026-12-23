import "./ssr-shim";

import "@fontsource-variable/jetbrains-mono";
import "./assets/main.css";

import { ViteSSG } from "vite-ssg";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import App from "./App.vue";
import { i18n } from "./i18n";
import { routes } from "./router";

if (!import.meta.env.SSR) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

export const createApp = ViteSSG(App, { routes }, ({ app, router }) => {
  app.use(i18n);

  if (!import.meta.env.SSR) {
    app.config.errorHandler = (err, _instance, info) => {
      console.error(`[Vue Error] ${info}:`, err);
    };

    router.afterEach(() => {
      ScrollTrigger.refresh();
    });

    if (import.meta.env.PROD && import.meta.env.VITE_UMAMI_WEBSITE_ID) {
      const analytics = document.createElement("script");
      analytics.defer = true;
      analytics.src = "https://analytics.nathanlemale.com/script.js";
      analytics.dataset.websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID;
      document.head.append(analytics);
    }
  }
});
