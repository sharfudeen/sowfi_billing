<script setup lang="ts">
import { RouterLink } from "vue-router";
import { ROUTES } from "../constants/routes";
</script>

<template>
  <div class="thank-you-page">
    <div class="purchase-steps">
      <div class="purchase-step active"><span>✓</span><strong>Cart</strong><i /></div>
      <div class="purchase-step active"><span>✓</span><strong>Checkout</strong><i /></div>
      <div class="purchase-step active"><span>✓</span><strong>Complete</strong></div>
    </div>

    <section class="confirmation-card panel">
      <span class="confirmation-check">✓</span>
      <span class="eyebrow">Order submitted</span>

      <h1>Thank you for your order, Priya!</h1>

      <p>
        Your SowfiCloud Pro order has been submitted.
        Connect your payment gateway and order backend to confirm payment and activation.
      </p>

      <div class="order-number">
        <span>Order reference</span>
        <strong>#SH-ORD-250531</strong>
      </div>

      <div class="confirmation-details">
        <div>
          <span class="service-icon green">▣</span>
          <div>
            <strong>SowfiCloud Pro</strong>
            <small>Annual billing · Pending activation</small>
          </div>
        </div>
        <strong>₹5,663.00</strong>
      </div>

      <div class="activation-note">
        <span>◷</span>
        <div>
          <strong>Order processing</strong>
          <span>Activation status will be updated when your backend confirms it.</span>
        </div>
      </div>

      <div class="confirmation-actions">
        <RouterLink :to="ROUTES['Products & Services']" class="primary-button">
          View my services →
        </RouterLink>
        <RouterLink :to="ROUTES['ClientDashboard']" class="secondary-button">
          Return to dashboard
        </RouterLink>
      </div>
    </section>

    <div class="confirmation-help">
      Need help with your order?
      <RouterLink :to="ROUTES['Support Tickets']">Contact support</RouterLink>
    </div>
  </div>
</template>