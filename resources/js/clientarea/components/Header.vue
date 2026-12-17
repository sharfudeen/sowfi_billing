<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { ROUTES } from "../constants/routes";
import Icon from "./Icon.vue";

defineProps<{ onMenu: () => void }>();

const open = ref<string | null>(null);

const primaryNav = [
  { label: "Client Area", path: ROUTES["ClientDashboard"] },
  { label: "Services", path: ROUTES["Products & Services"] },
  {
    label: "Domains",
    path: ROUTES["My Domains"],
    items: [
      ["My Domains", ROUTES["My Domains"]],
      ["Domain Renewals", ROUTES["My Domains"]],
      ["Transfer Domain", ROUTES["My Domains"]]
    ]
  },
  {
    label: "Billing",
    path: ROUTES["My Invoices"],
    items: [
      ["My Invoices", ROUTES["My Invoices"]],
      ["Payment Methods", ROUTES["Payment Methods"]]
    ]
  },
  {
    label: "Support",
    path: ROUTES["Support Tickets"],
    items: [
      ["Tickets", ROUTES["Support Tickets"]],
      ["Announcements", ROUTES["Announcements"]]
    ]
  },
  { label: "Affiliate Program", path: ROUTES["Affiliate Program"] }
];

const profileLinks = [
  ["My Account", ROUTES["My Account"], "contact"],
  ["User Management", ROUTES["User Management"], "users"],
  ["Account Security", ROUTES["Account Security"], "shield"],
  ["Payment Methods", ROUTES["Payment Methods"], "card"],
  ["Emails", ROUTES["Email History"], "mail"],
  ["Contacts", ROUTES["Contacts"], "contact"]
] as const;
</script>

<template>
  <header class="topbar">
    <div class="nav-wrap">
      <button class="mobile-menu" @click="onMenu" aria-label="Open menu">
        <Icon name="menu" />
      </button>

      <RouterLink :to="ROUTES['ClientDashboard']" class="brand">
        <span class="brand-mark"><span></span><span></span><span></span></span>
        <span>Sowfi<span>Host</span></span>
      </RouterLink>

      <nav class="primary-nav">
        <div v-for="item in primaryNav" :key="item.label" class="nav-item">
          <RouterLink :to="item.path" class="nav-link">
            {{ item.label }}
            <Icon v-if="item.items" name="chevron" :size="15" />
          </RouterLink>

          <div v-if="item.items" class="nav-dropdown">
            <RouterLink
              v-for="[label, path] in item.items"
              :key="label"
              :to="path"
            >
              {{ label }}
              <Icon name="arrow" :size="15" />
            </RouterLink>
          </div>
        </div>
      </nav>

      <div class="nav-actions">
        <button
          class="icon-button notification"
          @click="open = open === 'notifications' ? null : 'notifications'"
        >
          <Icon name="bell" />
          <span class="notification-dot">3</span>
        </button>

        <button
          class="profile-trigger"
          @click="open = open === 'profile' ? null : 'profile'"
        >
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&q=80"
            alt="Profile"
          />
          <span>
            <strong>Priya Sharma</strong>
            <small>Client account</small>
          </span>
          <Icon name="chevron" :size="16" />
        </button>

        <div v-if="open === 'profile'" class="profile-dropdown">
          <div class="dropdown-user">
            <strong>Priya Sharma</strong>
            <span>priya@tulipworks.in</span>
          </div>

          <div class="dropdown-links">
            <RouterLink
              v-for="[label, path, icon] in profileLinks"
              :key="label"
              :to="path"
              class="dropdown-link"
              @click="open = null"
            >
              <Icon :name="icon" :size="17" />
              {{ label }}
            </RouterLink>
          </div>

          <button class="logout" @click="open = null">
            <Icon name="logout" />
            Log out
          </button>
        </div>

        <div v-if="open === 'notifications'" class="notification-panel">
          <div class="panel-title">
            <strong>Notifications</strong>
            <button @click="open = null">Mark all read</button>
          </div>
          <div class="notice">
            <Icon name="invoice" />
            <div>
              <strong>Invoice #SH-24891 is due</strong>
              <small>Due in 3 days</small>
            </div>
          </div>
          <div class="notice">
            <Icon name="globe" />
            <div>
              <strong>Domain renewed</strong>
              <small>2 hours ago</small>
            </div>
          </div>
          <div class="notice">
            <Icon name="ticket" />
            <div>
              <strong>Support replied</strong>
              <small>Yesterday</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>