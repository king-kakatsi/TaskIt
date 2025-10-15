import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

 import AddCategorieView from '@/views/AddCategorieView.vue'
 import PostView from '@/views/PostView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },

    {
      path: '/AddCategorie',
      name: 'addcategorie',
      component: AddCategorieView,
    },
        {
            path: '/posts/:id',
            name: 'post-detail',
            component: PostView,
        }
  ],

})

export default router
