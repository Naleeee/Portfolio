import HomeView from "@/views/HomeView.vue";
import type { RouteRecordRaw } from "vue-router";

export const routes: RouteRecordRaw[] = [
  {
    path: "/",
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
    path: "/projects/volt",
    name: "Volt",
    component: () => import("@/views/Projects/VoltView.vue"),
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
];
