import {createRouter, createWebHistory} from 'vue-router'

import HomeView from '../views/Home.vue'
import AboutView from '../views/About.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView
  }
]

export default createRouter({
    history: createWebHistory(),
    routes
})