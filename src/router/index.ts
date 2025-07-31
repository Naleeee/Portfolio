import AboutView from "@/views/AboutView.vue";
import HomeView from "@/views/HomeView.vue";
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
  ],
});

export default router;
