<script setup lang="ts">
import { ref, computed } from "vue";
import PageHead from "../components/PageHead.vue";
import Tabs from "../components/Tabs.vue";
import Badge from "../components/Badge.vue";

const tab = ref("All tickets");

const tickets = [
  ["#TKT-7829", "SSL certificate not updating", "Technical Support", "Answered", "2 hours ago"],
  ["#TKT-7761", "Help migrating my WordPress site", "Migration", "Open", "Yesterday"],
  ["#TKT-7498", "Question about annual billing", "Billing", "Closed", "Apr 28, 2025"]
];

const filtered = computed(() =>
  tab.value === "All tickets"
    ? tickets
    : tickets.filter(t => t[3] === tab.value)
);
</script>

<template>
  <PageHead
    title="Support Tickets"
    description="Get help from our hosting specialists and track conversations."
  >
    <template #action>
      <button class="primary-button">+ Open new ticket</button>
    </template>
  </PageHead>

  <section class="panel table-panel">
    <Tabs
      :tabs="['All tickets', 'Open', 'Answered', 'Closed']"
      :active="tab"
      @change="tab = $event"
    />

    <div class="ticket-list">
      <article v-for="ticket in filtered" :key="ticket[0]" class="ticket-item">
        <span class="ticket-symbol">✉</span>
        <div>
          <small>{{ ticket[0] }} · {{ ticket[2] }}</small>
          <h3>{{ ticket[1] }}</h3>
          <p>Last updated {{ ticket[4] }}</p>
        </div>
        <Badge :tone="ticket[3] === 'Open' ? 'amber' : ticket[3] === 'Answered' ? 'blue' : 'gray'">
          {{ ticket[3] }}
        </Badge>
        <button>→</button>
      </article>
    </div>
  </section>
</template>