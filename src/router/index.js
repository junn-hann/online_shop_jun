import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '../pages/AboutPage.vue'
import ProductPage from '../pages/LandingPage.vue'
import AboutPage from '../pages/ProductPage.vue'
const router = createRouter({
 history: createWebHistory(),
 routes: [
 { path: '/', component: LandingPage },
 { path: '/product', component: ProductPage },
 { path: '/about', component: AboutPage },
 ],
})
export default router
