import AboutView from '@/views/AboutView.vue';
import HomeView from '@/views/HomeView.vue';
import NotFoundView from '@/views/NotFoundPage.vue';
import Area21View from '@/views/projects/Area21View.vue';
import BombermanView from '@/views/projects/BombermanView.vue';
import DotfilesView from '@/views/projects/DotfilesView.vue';
import FlareView from '@/views/projects/FlareView.vue';
import MedaliView from '@/views/projects/MedaliView.vue';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/projects',
      name: 'projects',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notFound',
      component: NotFoundView,
    },
    {
      path: '/projects/medali',
      name: 'medali',
      component: MedaliView,
    },
    {
      path: '/projects/flare',
      name: 'flare',
      component: FlareView,
    },
    {
      path: '/projects/area21',
      name: 'area21',
      component: Area21View,
    },
    {
      path: '/projects/dotfiles',
      name: 'dotfiles',
      component: DotfilesView,
    },
    {
      path: '/projects/bomberman',
      name: 'bomberman',
      component: BombermanView,
    },
  ],
  scrollBehavior(to) {
    if (to.path === '/projects' || to.path === '/projects/') {
      return new Promise(() => {
        setTimeout(() => {
          router.push('/');
        }, 500);
      });
    } else {
      return { top: 0, left: 0 };
    }
  },
});

export default router;
