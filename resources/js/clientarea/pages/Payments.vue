
<script setup lang="ts">
import { ref } from "vue";
import PageHead from "../components/PageHead.vue";
import Badge from "../components/Badge.vue";

const autoRenew = ref(true);
const balance = ref(1250);
</script>

<template>
  <PageHead
    title="Payment Methods"
    description="Manage saved payment options and account funds."
  >
    <template #action>
      <button class="primary-button">+ Add payment method</button>
    </template>
  </PageHead>

  <div class="payment-grid">
    <section class="panel">
      <div class="panel-heading">
        <div>
          <h2>Saved payment methods</h2>
          <p>Used for automatic renewals</p>
        </div>
      </div>

      <div class="payment-card dark-card">
        <div class="card-top">
          <span class="chip"></span>
          <strong>VISA</strong>
        </div>
        <span>•••• &nbsp;•••• &nbsp;•••• &nbsp;4242</span>
        <div>
          <small>PRIYA SHARMA</small>
          <small>09/28</small>
        </div>
      </div>

      <div class="payment-option">
        <span class="upi">UPI</span>
        <div>
          <strong>priya@okaxis</strong>
          <small>Verified UPI ID</small>
        </div>
        <Badge>Active</Badge>
      </div>

      <div class="accepted">
        <span>Also accepted</span>
        <strong>Debit Card</strong>
        <strong>PayPal</strong>
        <strong>Net Banking</strong>
      </div>
    </section>

    <section class="panel funds-card">
      <span class="service-icon green">▤</span>
      <p>Available account credit</p>
      <h2>₹{{ balance.toLocaleString("en-IN") }}.00</h2>
      <span>Funds are automatically applied to your next invoice.</span>
      <button class="secondary-button" @click="balance += 500">
        + Add demo funds
      </button>
    </section>
  </div>

  <section class="panel auto-renew">
    <div>
      <span class="service-icon violet">◷</span>
      <div>
        <h3>Automatic renewals</h3>
        <p>Automatically pay invoices using Visa •••• 4242.</p>
      </div>
    </div>

    <label class="switch">
      <input v-model="autoRenew" type="checkbox" />
      <i></i>
      <span>{{ autoRenew ? "Enabled" : "Disabled" }}</span>
    </label>
  </section>
</template>