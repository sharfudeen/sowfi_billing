import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw
} from 'vue-router'

import { ROUTES } from '../constants/routes'

import MainLayout from '../layouts/MainLayout.vue'
import CommerceLayout from '../layouts/CommerceLayout.vue'

const routes: RouteRecordRaw[] = [
  {
    path: ROUTES.ClientDashboard,
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'ClientDashboard',
        component: () => import('../pages/ClientDashboard.vue')
      },
      {
        path: 'account-details',
        name: 'Account',
        component: () => import('../pages/Account.vue')
      },
      {
        path: 'services',
        name: 'Services',
        component: () => import('../pages/Services.vue')
      },
      {
        path: 'domains',
        name: 'Domains',
        component: () => import('../pages/Domains.vue')
      },
      {
        path: 'support-tickets',
        name: 'Tickets',
        component: () => import('../pages/Tickets.vue')
      },
      {
        path: 'invoices',
        name: 'Invoices',
        component: () => import('../pages/Invoices.vue')
      },
      {
        path: 'affiliate-program',
        name: 'Affiliate',
        component: () => import('../pages/Affiliate.vue')
      },
      {
        path: 'announcements',
        name: 'Announcements',
        component: () => import('../pages/Announcements.vue')
      },
      {
        path: 'emails',
        name: 'Emails',
        component: () => import('../pages/Emails.vue')
      },
      {
        path: 'user-management',
        name: 'Users',
        component: () => import('../pages/Users.vue')
      },
      {
        path: 'payments',
        name: 'Payments',
        component: () => import('../pages/Payments.vue')
      },
      {
        path: 'contacts',
        name: 'Contacts',
        component: () => import('../pages/Contacts.vue')
      },
      {
        path: 'account-security',
        name: 'Security',
        component: () => import('../pages/Security.vue')
      }
    ]
  },

  {
    path: ROUTES["Your Cart"],
    component: CommerceLayout,
    children: [
      {
        path: '',
        name: 'Cart',
        component: () => import('../pages/Cart.vue')
      }
    ]
  },

  {
    path: ROUTES["Checkout"],
    component: CommerceLayout,
    children: [
      {
        path: '',
        name: 'Checkout',
        component: () => import('../pages/Checkout.vue')
      }
    ]
  },

  {
    path: ROUTES["Order Confirmed"],
    component: CommerceLayout,
    children: [
      {
        path: '',
        name: 'ThankYou',
        component: () => import('../pages/ThankYou.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  }
})

export default router
