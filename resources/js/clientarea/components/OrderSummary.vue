<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(defineProps<{
  discount?: number;
}>(), {
  discount: 0
});

const subtotal = 4799;
const tax = computed(() => Math.round((subtotal - props.discount) * 0.18));
const total = computed(() => subtotal - props.discount + tax.value);

const format = (value: number) =>
  value.toLocaleString("en-IN", {
    minimumFractionDigits: 2
  });
</script>

<template>
  <aside class="panel order-summary">
    <h2>Order summary</h2>

    <div class="summary-line">
      <span>Subtotal</span>
      <strong>₹{{ format(subtotal) }}</strong>
    </div>

    <div v-if="discount" class="summary-line discount-line">
      <span>Promo discount</span>
      <strong>−₹{{ format(discount) }}</strong>
    </div>

    <div class="summary-line">
      <span>GST (18%)</span>
      <strong>₹{{ format(tax) }}</strong>
    </div>

    <div class="summary-total">
      <span>
        Total due
        <small>INR, billed annually</small>
      </span>
      <strong>₹{{ format(total) }}</strong>
    </div>

    <slot :total="total" />

    <div class="secure-note">
      <span>🔒</span>
      <span>
        <strong>Secure checkout</strong>
        Your payment information is encrypted.
      </span>
    </div>
  </aside>
</template>