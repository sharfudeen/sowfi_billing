<script setup lang="ts">
import { ref, computed } from "vue";
import PageHead from "../components/PageHead.vue";
import Tabs from "../components/Tabs.vue";
import Badge from "../components/Badge.vue";

const tab = ref("All domains");

const domains = ref([
  { name: "sowfistudio.com", status: "Active", renewal: "18 Sep 2025", auto: true },
  { name: "tulipworks.in", status: "Active", renewal: "06 Nov 2025", auto: true },
  { name: "pixelgrove.co", status: "Expiring", renewal: "09 Jun 2025", auto: false },
  { name: "weaveworks.net", status: "Transferred", renewal: "22 Jan 2026", auto: true }
]);

const tabs = ["All domains", "Active", "Transferred", "Expired"];

const filtered = computed(() =>
  tab.value === "All domains"
    ? domains.value
    : domains.value.filter(d => d.status === tab.value)
);
</script>

<template>
  <PageHead
    title="My Domains"
    description="Manage renewals, nameservers, registrar KYC, and domain security."
  >
    <template #action>
      <div class="button-row">
        <button class="secondary-button">Transfer domain</button>
        <button class="primary-button">+ Register domain</button>
      </div>
    </template>
  </PageHead>

  <section class="panel table-panel">
    <Tabs :tabs="tabs" :active="tab" @change="tab = $event" />

    <div class="data-table">
      <div class="table-row domain-row table-head">
        <span>Domain</span>
        <span>Status</span>
        <span>Renewal date</span>
        <span>Auto renew</span>
        <span>Registrar lock</span>
        <span></span>
      </div>

      <div v-for="domain in filtered" :key="domain.name" class="table-row domain-row">
        <div class="table-product">
          <span class="service-icon blue">◎</span>
          <span>
            <strong>{{ domain.name }}</strong>
            <small>KYC verified</small>
          </span>
        </div>

        <Badge :tone="domain.status === 'Expiring' ? 'amber' : 'green'">
          {{ domain.status }}
        </Badge>

        <span>{{ domain.renewal }}</span>

        <label class="switch">
          <input v-model="domain.auto" type="checkbox" />
          <i></i>
          <span>{{ domain.auto ? "On" : "Off" }}</span>
        </label>

        <span class="lock-state">♢ Locked</span>
        <button class="mini-button">Manage DNS</button>
      </div>
    </div>
  </section>
</template>