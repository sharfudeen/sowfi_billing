<script setup lang="ts">
import { RouterLink } from "vue-router";
import { ROUTES } from "../constants/routes";
import Icon from "./Icon.vue";

defineProps<{
  open: boolean;
}>();

defineEmits<{
  close: [];
}>();

const workspace = [
  ["Overview", ROUTES["ClientDashboard"], "home"],
  ["Products & Services", ROUTES["Products & Services"], "server"],
  ["Domains", ROUTES["My Domains"], "globe"],
  ["Invoices", ROUTES["My Invoices"], "invoice"],
  ["Support Tickets", ROUTES["Support Tickets"], "ticket"],
  ["Announcements", ROUTES["Announcements"], "megaphone"],
  ["Affiliate Program", ROUTES["Affiliate Program"], "affiliate"]
] as const;

const account = [
  ["My Account", ROUTES["My Account"], "contact"],
  ["User Management", ROUTES["User Management"], "users"],
  ["Payment Methods", ROUTES["Payment Methods"], "card"],
  ["Security", ROUTES["Account Security"], "shield"]
] as const;
</script>

<template>
  <button
    v-if="open"
    class="sidebar-backdrop"
    aria-label="Close menu"
    @click="$emit('close')"
  />

  <aside class="sidebar" :class="{ 'sidebar-open': open }">
    <div class="mobile-side-head">
      <span>Navigation</span>
      <button @click="$emit('close')"><Icon name="x" /></button>
    </div>

    <div class="side-label">Workspace</div>

    <nav>
      <RouterLink
        v-for="[label, href, icon] in workspace"
        :key="label"
        :to="href"
        class="side-link"
        :class="{ active: $route.path === href }"
        @click="$emit('close')"
      >
        <Icon :name="icon" :size="19" />
        <span>{{ label }}</span>
        <small v-if="label === 'Support Tickets'">2</small>
      </RouterLink>
    </nav>

    <div class="side-label account-label">Account settings</div>

    <nav>
      <RouterLink
        v-for="[label, href, icon] in account"
        :key="label"
        :to="href"
        class="side-link"
        :class="{ active: $route.path === href }"
        @click="$emit('close')"
      >
        <Icon :name="icon" :size="19" />
        <span>{{ label }}</span>
      </RouterLink>
    </nav>

    <div class="help-card">
      <span><Icon name="ticket" /></span>
      <strong>Need a hand?</strong>
      <p>Our hosting experts are available around the clock.</p>
      <RouterLink :to="ROUTES['Support Tickets']">
        Get support <Icon name="arrow" :size="15" />
      </RouterLink>
    </div>
  </aside>
</template>
