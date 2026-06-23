import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/HomeView.vue'
import Catalog from '../views/CatalogView.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: Home,
    },
    {
        path: '/catalog',
        name: 'catalog',
        component: Catalog,
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router