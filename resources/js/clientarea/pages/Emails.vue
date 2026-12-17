<script setup lang="ts">
import { ref } from "vue";
import PageHead from "../components/PageHead.vue";

const emails = [
  ["Your May invoice is ready", "Invoice", "May 28, 2025"],
  ["Ticket #TKT-7829 has a new reply", "Support", "May 26, 2025"],
  ["Welcome to SowfiCloud Pro", "Product", "May 18, 2025"],
  ["Domain renewal reminder", "Domain", "May 12, 2025"]
];

const preferences = ref([
  { name: "General Emails", description: "All account-related emails", enabled: true },
  { name: "Invoice Emails", description: "New invoices, reminders, and overdue notices", enabled: true },
  { name: "Support Emails", description: "Support ticket communications", enabled: true },
  { name: "Product Emails", description: "Welcome emails and lifecycle notifications", enabled: true },
  { name: "Domain Emails", description: "Registration and renewal notices", enabled: true },
  { name: "Affiliate Emails", description: "Affiliate notifications", enabled: true },
  { name: "Marketing Emails", description: "Announcements and marketing emails", enabled: false }
]);
</script>

<template>
  <PageHead
    title="Emails"
    description="Review email history and decide what lands in your inbox."
  />

  <div class="email-grid">
    <section class="panel">
      <div class="panel-heading">
        <div>
          <h2>Recent emails</h2>
          <p>Your latest account communications</p>
        </div>
      </div>

      <div v-for="email in emails" :key="email[0]" class="email-row">
        <span>✉</span>
        <div>
          <strong>{{ email[0] }}</strong>
          <small>{{ email[1] }} · {{ email[2] }}</small>
        </div>
        <span>→</span>
      </div>
    </section>

    <section class="panel preference-panel">
      <div class="panel-heading">
        <div>
          <h2>Email preferences</h2>
          <p>Control notifications by category</p>
        </div>
      </div>

      <div v-for="pref in preferences" :key="pref.name" class="preference">
        <div>
          <strong>{{ pref.name }}</strong>
          <span>{{ pref.description }}</span>
        </div>
        <label class="switch">
          <input v-model="pref.enabled" type="checkbox" />
          <i></i>
        </label>
      </div>
    </section>
  </div>
</template>