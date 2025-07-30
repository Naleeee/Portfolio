import HomeView from "@/views/HomeView.vue";
// import ComparatorView from "@/views/ComparatorView.vue";
// import CSVLoaderView from "@/views/CSVLoaderView.vue";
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
    // {
    //   path: "/comparator",
    //   name: "Comparator",
    //   component: ComparatorView,
    // },
    // {
    //   path: "/csv-loader",
    //   name: "CSV Loader",
    //   component: CSVLoaderView,
    // },
  ],
});

export default router;
