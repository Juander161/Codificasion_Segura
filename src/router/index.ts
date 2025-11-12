/**
 * Configuración de rutas con guards de autenticación
 * Implementa protección de rutas y redirecciones seguras
 */

import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import { authService } from '../services/authService';
import HomePage from '../views/HomePage.vue';
import LoginPage from '../pages/LoginPage.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginPage,
    meta: {
      requiresAuth: false,
      guestOnly: true, // Solo accesible si no está autenticado
    },
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage,
    meta: {
      requiresAuth: true, // Requiere autenticación
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home',
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

/**
 * Guard de navegación global
 * Verifica autenticación antes de cada ruta
 */
router.beforeEach(async (to, from, next) => {
  // Verificar si la ruta requiere autenticación
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
  const guestOnly = to.matched.some((record) => record.meta.guestOnly);
  
  // Verificar si el usuario está autenticado
  const isAuthenticated = await authService.isAuthenticated();

  if (requiresAuth && !isAuthenticated) {
    // Ruta protegida y usuario no autenticado -> redirigir a login
    console.log('Acceso denegado: Requiere autenticación');
    next({
      path: '/login',
      query: { redirect: to.fullPath }, // Guardar ruta de destino
    });
  } else if (guestOnly && isAuthenticated) {
    // Ruta solo para invitados y usuario autenticado -> redirigir a home
    console.log('Usuario ya autenticado, redirigiendo a home');
    next('/home');
  } else {
    // Permitir navegación
    next();
  }
});

/**
 * Guard de navegación después de cada cambio
 * Registra la navegación para auditoría
 */
router.afterEach((to, from) => {
  console.log(`Navegación: ${from.path} -> ${to.path}`);
});

export default router;
