import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import WisataView from '../views/WisataView.vue'
import DetailView from '../views/DetailView.vue'
import GaleriView from '../views/GaleriView.vue'
import KontakView from '../views/KontakView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/wisata', component: WisataView },
    { path: '/wisata/:id', component: DetailView },
    { path: '/galeri', component: GaleriView },
    { path: '/kontak', component: KontakView }
  ]
})

export default router