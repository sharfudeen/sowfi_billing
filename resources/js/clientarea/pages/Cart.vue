
<script setup lang="ts">
import { ref, computed } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { ROUTES } from "../constants/routes";
import OrderSummary from "../components/OrderSummary.vue";
import Badge from "../components/Badge.vue";

const router = useRouter();
const promo = ref("");
const discount = ref(0);
const message = ref("");
const billing = ref("yearly");
const productPrice = computed(() => billing.value === "yearly" ? 4799 : 499);

function applyPromo() {
  if (promo.value.trim().toUpperCase() === "SOWFI20") {
    discount.value = 960;
    message.value = "SOWFI20 applied successfully.";
  } else {
    discount.value = 0;
    message.value = "Invalid promo code.";
  }
}
</script>

<template>
  <div class="commerce-page">
    <div class="purchase-steps">
      <div class="purchase-step active"><span>1</span><strong>Cart</strong><i /></div>
      <div class="purchase-step"><span>2</span><strong>Checkout</strong><i /></div>
      <div class="purchase-step"><span>3</span><strong>Complete</strong></div>
    </div>

    <div class="commerce-title">
      <span class="eyebrow">Your selection</span>
      <h1>Review your cart</h1>
      <p>Confirm your plan and billing cycle before continuing.</p>
    </div>

    <div class="commerce-grid">
      <div class="cart-content">
        <section class="panel cart-item">
          <span class="cart-product-icon">▣</span>
          <div class="cart-product">
            <div>
              <Badge>Most popular</Badge>
              <h2>SowfiCloud Pro</h2>
              <p>Fast, managed cloud hosting for growing businesses.</p>
            </div>
            <div class="cart-price">
              <strong>₹{{ productPrice.toLocaleString("en-IN") }}</strong>
              <span>/ {{ billing === "yearly" ? "year" : "month" }}</span>
            </div>
          </div>

          <div class="plan-features">
            <span>✓ 5 websites</span>
            <span>✓ 50 GB NVMe storage</span>
            <span>✓ Free SSL & daily backups</span>
          </div>

          <div class="cart-controls">
            <label>
              Billing cycle
              <select v-model="billing">
                <option value="yearly">Annually — ₹4,799/year</option>
                <option value="monthly">Monthly — ₹499/month</option>
              </select>
            </label>
          </div>
        </section>

        <section class="panel promo-card">
          <div>
            <h3>Have a promo code?</h3>
            <p>Enter your code to apply a discount to this order.</p>
            <div class="promo-input">
              <input v-model="promo" placeholder="Enter promo code" />
              <button @click="applyPromo">Apply code</button>
            </div>
            <small v-if="message" :class="discount ? 'promo-success' : 'promo-error'">
              {{ message }}
            </small>
          </div>
        </section>

        <RouterLink :to="ROUTES['Products & Services']" class="continue-shopping">
          ← Continue shopping
        </RouterLink>
      </div>

      <OrderSummary :discount="discount">
        <template #default>
          <button class="checkout-button" @click="router.push(ROUTES['Checkout'])">
            Continue to checkout →
          </button>
        </template>
      </OrderSummary>
    </div>
  </div>
</template>