import HomeView from "@/views/HomeView.vue";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      redirect: { name: "Home" },
    },
    {
      path: "/home",
      name: "Home",
      component: HomeView,
    },
    {
      path: "/about",
      name: "About",
      component: () => import("@/views/AboutView.vue"),
    },
    {
      path: "/projects/medali",
      name: "Medali",
      component: () => import("@/views/Projects/MedaliView.vue"),
    },
    {
      path: "/projects/flare",
      name: "Flare",
      component: () => import("@/views/Projects/FlareView.vue"),
    },
    {
      path: "/projects/dotfiles",
      name: "Dotfiles",
      component: () => import("@/views/Projects/DotfilesView.vue"),
    },
    {
      path: "/projects/area-21",
      name: "Area-21",
      component: () => import("@/views/Projects/Area21View.vue"),
    },
    {
      path: "/projects/bomberman",
      name: "Bomberman",
      component: () => import("@/views/Projects/BombermanView.vue"),
    },

    {
      path: "/:pathMatch(.*)*",
      name: "NotFound",
      component: () => import("@/views/NotFoundView.vue"),
    },
  ],

  scrollBehavior() {
    return { top: 0, left: 0 };
  },
});

router.afterEach(() => {
  ScrollTrigger.refresh();
});

export default router;
