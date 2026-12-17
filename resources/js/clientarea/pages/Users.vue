<script setup lang="ts">
import { ref } from "vue";
import PageHead from "../components/PageHead.vue";
import Badge from "../components/Badge.vue";

const users = ref([
  { name: "Priya Sharma", email: "priya@tulipworks.in", role: "Owner" },
  { name: "Arjun Kumar", email: "arjun@tulipworks.in", role: "Billing & Support" }
]);

const permissions = [
  "Modify Master Account Profile",
  "View & Manage Contacts",
  "View Products & Services",
  "View & Modify Product Passwords",
  "Perform Single Sign-On",
  "View Domains",
  "Manage Domain Settings",
  "View & Pay Invoices",
  "View & Accept Quotes",
  "View & Open Support Tickets",
  "View & Manage Affiliate Account",
  "View Emails",
  "Place New Orders/Upgrades/Cancellations"
];

const selected = ref([
  "View Products & Services",
  "View & Pay Invoices",
  "View & Open Support Tickets"
]);

const admin = ref(false);

function removeUser(email: string) {
  if (confirm("Remove this user's access?")) {
    users.value = users.value.filter(user => user.email !== email);
  }
}
</script>

<template>
  <PageHead
    title="User Management"
    description="Invite teammates and control who can access your account."
  >
    <template #action>
      <button class="primary-button" @click="alert('Connect your invitation API here.')">
        + Invite user
      </button>
    </template>
  </PageHead>

  <section class="panel users-panel">
    <div class="panel-heading">
      <div>
        <h2>Account users</h2>
        <p>{{ users.length }} users have access to this account</p>
      </div>
    </div>

    <div v-for="user in users" :key="user.email" class="user-row">
      <span class="avatar initials">{{ user.name.split(' ').map(n => n[0]).join('') }}</span>
      <div>
        <strong>{{ user.name }}</strong>
        <span>{{ user.email }}</span>
      </div>
      <span>{{ user.role }}</span>
      <Badge v-if="user.role === 'Owner'" tone="blue">Owner</Badge>
      <button v-else class="danger-button" @click="removeUser(user.email)">
        Remove access
      </button>
    </div>
  </section>

  <section class="panel permission-panel">
    <div class="panel-heading">
      <div>
        <h2>Role permissions</h2>
        <p>Choose specific access or grant all permissions as Admin.</p>
      </div>
      <label class="admin-check">
        <input v-model="admin" type="checkbox" />
        All permissions as Admin
      </label>
    </div>

    <div class="permissions-grid">
      <label v-for="permission in permissions" :key="permission">
        <input
          v-model="selected"
          type="checkbox"
          :value="permission"
          :disabled="admin"
        />
        <span>
          <strong>{{ permission }}</strong>
          <small>Allow access to this area and its actions.</small>
        </span>
      </label>
    </div>
  </section>
</template>
