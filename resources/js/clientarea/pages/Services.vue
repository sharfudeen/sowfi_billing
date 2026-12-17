<script setup lang="ts">
import { ref, computed } from "vue";
import { RouterLink } from "vue-router";
import { ROUTES } from "../constants/routes";
import PageHead from "../components/PageHead.vue";
import Tabs from "../components/Tabs.vue";
import Badge from "../components/Badge.vue";

const tab = ref("All");

const services = [
  ["SowfiCloud Pro", "sowfistudio.com", "Cloud Hosting", "Active", "₹4,799 / year", "18 Sep 2025"],
  ["Managed WordPress", "tulipworks.in", "WordPress Hosting", "Active", "₹2,499 / year", "06 Nov 2025"],
  ["SiteGuard Security", "sowfistudio.com", "Add-on", "Active", "₹899 / year", "18 Sep 2025"],
  ["Starter Linux Hosting", "paperkite.in", "Shared Hosting", "Pending", "₹1,299 / year", "Awaiting setup"]
];

const tabs = ["All", "Active", "Pending", "Suspended", "Terminated", "Cancelled"];

const filtered = computed(() =>
  tab.value === "All"
    ? services
    : services.filter(service => service[3] === tab.value)
);
</script>

<template>
  <PageHead
    title="Products & Services"
    description="Manage your hosting plans, add-ons, and service lifecycle."
  >
    <template #action>
      <RouterLink :to="ROUTES['Your Cart']" class="primary-button">
        + Order a new service
      </RouterLink>
    </template>
  </PageHead>

  <section class="panel table-panel">
    <Tabs :tabs="tabs" :active="tab" @change="tab = $event" />

    <div class="data-table">
      <div class="table-row table-head">
        <span>Product</span>
        <span>Type</span>
        <span>Status</span>
        <span>Billing</span>
        <span>Next renewal</span>
        <span></span>
      </div>

      <div v-for="service in filtered" :key="service[0]" class="table-row">
        <div class="table-product">
          <span class="service-icon violet">▣</span>
          <span>
            <strong>{{ service[0] }}</strong>
            <small>{{ service[1] }}</small>
          </span>
        </div>
        <span>{{ service[2] }}</span>
        <Badge :tone="service[3] === 'Active' ? 'green' : 'amber'">
          {{ service[3] }}
        </Badge>
        <strong>{{ service[4] }}</strong>
        <span>{{ service[5] }}</span>
        <button class="mini-button">Manage</button>
      </div>
    </div>
  </section>
</template>