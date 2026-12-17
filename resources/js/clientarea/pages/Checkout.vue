
<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { ROUTES } from "../constants/routes";
import OrderSummary from "../components/OrderSummary.vue";

const router = useRouter();
const payment = ref("card");

const form = ref({
  firstName: "Priya",
  lastName: "Sharma",
  email: "priya@tulipworks.in",
  phone: "+91 98765 43210",
  company: "Tulip Works Pvt. Ltd.",
  gstin: "29AAECT1234R1ZP",
  address: "18, Indiranagar Main Road",
  city: "Bengaluru",
  state: "Karnataka",
  pincode: "560038",
  country: "India",
  cardNumber: "",
  cardName: "Priya Sharma",
  expiry: "",
  cvv: ""
});

function placeOrder() {
  router.push(ROUTES["Order Confirmed"]);
}
</script>

<template>
  <div class="commerce-page">
    <div class="purchase-steps">
      <div class="purchase-step active"><span>✓</span><strong>Cart</strong><i /></div>
      <div class="purchase-step active"><span>2</span><strong>Checkout</strong><i /></div>
      <div class="purchase-step"><span>3</span><strong>Complete</strong></div>
    </div>

    <div class="commerce-title">
      <span class="eyebrow">Secure checkout</span>
      <h1>Complete your order</h1>
      <p>Enter your billing and payment details to activate your hosting.</p>
    </div>

    <form class="commerce-grid" @submit.prevent="placeOrder">
      <div class="checkout-content">
        <section class="panel checkout-section">
          <div class="checkout-heading">
            <span>1</span>
            <div>
              <h2>Contact information</h2>
              <p>Your order confirmation will be sent here.</p>
            </div>
          </div>

          <div class="form-grid">
            <label class="field">
              <span>First name</span>
              <input v-model="form.firstName" required />
            </label>
            <label class="field">
              <span>Last name</span>
              <input v-model="form.lastName" required />
            </label>
            <label class="field">
              <span>Email address</span>
              <input v-model="form.email" type="email" required />
            </label>
            <label class="field">
              <span>Phone number</span>
              <input v-model="form.phone" required />
            </label>
          </div>
        </section>

        <section class="panel checkout-section">
          <div class="checkout-heading">
            <span>2</span>
            <div>
              <h2>Billing address</h2>
              <p>This address will appear on your invoice.</p>
            </div>
          </div>

          <div class="form-grid">
            <label class="field">
              <span>Company name</span>
              <input v-model="form.company" />
            </label>
            <label class="field">
              <span>GSTIN</span>
              <input v-model="form.gstin" />
            </label>
            <label class="field field-wide">
              <span>Street address</span>
              <input v-model="form.address" required />
            </label>
            <label class="field">
              <span>City</span>
              <input v-model="form.city" required />
            </label>
            <label class="field">
              <span>State</span>
              <input v-model="form.state" required />
            </label>
            <label class="field">
              <span>Pincode</span>
              <input v-model="form.pincode" required />
            </label>
            <label class="field">
              <span>Country</span>
              <select v-model="form.country">
                <option>India</option>
                <option>Singapore</option>
                <option>United Arab Emirates</option>
              </select>
            </label>
          </div>
        </section>

        <section class="panel checkout-section">
          <div class="checkout-heading">
            <span>3</span>
            <div>
              <h2>Payment method</h2>
              <p>Choose your payment method.</p>
            </div>
          </div>

          <div class="payment-tabs">
            <button
              v-for="option in [
                ['card', 'Credit / Debit Card'],
                ['upi', 'UPI'],
                ['paypal', 'PayPal']
              ]"
              :key="option[0]"
              type="button"
              :class="{ active: payment === option[0] }"
              @click="payment = option[0]"
            >
              {{ option[1] }}
            </button>
          </div>

          <div v-if="payment === 'card'" class="card-fields">
            <label class="field field-wide">
              <span>Card number</span>
              <input
                v-model="form.cardNumber"
                required
                inputmode="numeric"
                autocomplete="cc-number"
                placeholder="1234 5678 9012 3456"
              />
            </label>
            <label class="field">
              <span>Name on card</span>
              <input v-model="form.cardName" required autocomplete="cc-name" />
            </label>
            <div class="split-fields">
              <label class="field">
                <span>Expiry date</span>
                <input v-model="form.expiry" required placeholder="MM/YY" />
              </label>
              <label class="field">
                <span>CVV</span>
                <input v-model="form.cvv" required type="password" autocomplete="cc-csc" />
              </label>
            </div>
          </div>

          <div v-else class="alternate-payment">
            <strong>{{ payment === "upi" ? "Pay securely using UPI" : "Continue with PayPal" }}</strong>
            <p>Your selected payment provider will handle the payment.</p>
          </div>

          <label class="save-payment">
            <input type="checkbox" />
            Save this payment method for automatic renewals
          </label>
        </section>
      </div>

      <OrderSummary>
        <template #default="{ total }">
          <button class="checkout-button" type="submit">
            Pay ₹{{ total.toLocaleString("en-IN", { minimumFractionDigits: 2 }) }}
          </button>
          <p class="order-consent">
            By placing this order, you agree to our Terms of Service and Refund Policy.
          </p>
        </template>
      </OrderSummary>
    </form>
  </div>
</template>