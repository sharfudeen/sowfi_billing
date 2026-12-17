<script setup lang="ts">
import { ref, computed } from "vue";
import PageHead from "../components/PageHead.vue";
import Tabs from "../components/Tabs.vue";
import Badge from "../components/Badge.vue";

const tab = ref("All");

const invoices = [
  ["#SH-24891", "Cloud Hosting Renewal", "28 May 2025", "₹4,799.00", "Unpaid"],
  ["#SH-24107", "Managed WordPress", "06 Nov 2024", "₹2,499.00", "Paid"],
  ["#SH-23614", "Domain Renewal · sowfistudio.com", "18 Sep 2024", "₹1,199.00", "Paid"],
  ["#SH-22843", "Starter Hosting", "11 Jun 2024", "₹1,299.00", "Refunded"]
];

const filtered = computed(() =>
  tab.value === "All"
    ? invoices
    : invoices.filter(i => i[4] === tab.value)
);
</script>

<template>
  <PageHead
    title="My Invoices"
    description="Review, download, and pay all your account invoices."
  />

  <section class="panel table-panel">
    <Tabs
      :tabs="['All', 'Paid', 'Unpaid', 'Cancelled', 'Refunded']"
      :active="tab"
      @change="tab = $event"
    />

    <div class="data-table">
      <div class="table-row invoice-row table-head">
        <span>Invoice</span>
        <span>Description</span>
        <span>Issue date</span>
        <span>Amount</span>
        <span>Status</span>
        <span></span>
      </div>

      <div v-for="invoice in filtered" :key="invoice[0]" class="table-row invoice-row">
        <strong>{{ invoice[0] }}</strong>
        <span>{{ invoice[1] }}</span>
        <span>{{ invoice[2] }}</span>
        <strong>{{ invoice[3] }}</strong>
        <Badge :tone="invoice[4] === 'Paid' ? 'green' : invoice[4] === 'Unpaid' ? 'amber' : 'gray'">
          {{ invoice[4] }}
        </Badge>
        <button :class="invoice[4] === 'Unpaid' ? 'mini-button filled' : 'mini-button'">
          {{ invoice[4] === 'Unpaid' ? 'Pay now' : 'View' }}
        </button>
      </div>
    </div>
  </section>
</template>