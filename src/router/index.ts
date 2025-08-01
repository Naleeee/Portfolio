import AboutView from "@/views/AboutView.vue";
import HomeView from "@/views/HomeView.vue";
import NotFoundView from "@/views/NotFoundView.vue";
import Area21View from "@/views/Projects/Area21View.vue";
import BombermanView from "@/views/Projects/BombermanView.vue";
import DotfilesView from "@/views/Projects/DotfilesView.vue";
import FlareView from "@/views/Projects/FlareView.vue";
import MedaliView from "@/views/Projects/MedaliView.vue";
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
      component: AboutView,
    },
    {
      path: "/projects/medali",
      name: "Medali",
      component: MedaliView,
    },
    {
      path: "/projects/flare",
      name: "Flare",
      component: FlareView,
    },
    {
      path: "/projects/dotfiles",
      name: "Dotfiles",
      component: DotfilesView,
    },
    {
      path: "/projects/area-21",
      name: "Area 21",
      component: Area21View,
    },
    {
      path: "/projects/bomberman",
      name: "Bomberman",
      component: BombermanView,
    },

    {
      path: "/:pathMatch(.*)*",
      name: "notFound",
      component: NotFoundView,
    },
  ],

  scrollBehavior(to) {
    if (to.path === "/projects" || to.path === "/projects/") {
      return new Promise(() => {
        setTimeout(() => {
          router.push("/");
        }, 500);
      });
    } else {
      return { top: 0, left: 0 };
    }
  },
});

export default router;
