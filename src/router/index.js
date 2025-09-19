import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../components/Dashboard.vue'
import Schedule from '../components/Schedule.vue'
import Classes from '../components/Classes.vue'
import Profile from '../components/Profile.vue'
import Settings from '../components/Settings.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/schedule', component: Schedule },
  { path: '/classes', component: Classes },
  { path: '/profile', component: Profile },
  { path: '/settings', component: Settings }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
