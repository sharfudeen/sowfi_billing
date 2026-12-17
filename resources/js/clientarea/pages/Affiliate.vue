
<script setup lang="ts">
import PageHead from "../components/PageHead.vue";
</script>

<template>
  <PageHead
    title="Affiliate Program"
    description="Share SowfiHost and earn rewards for every successful referral."
  />

  <section class="affiliate-hero">
    <div>
      <span class="badge badge-blue">SowfiHost Partners</span>
      <h2>Great hosting is better when shared.</h2>
      <p>
        Earn up to ₹2,500 for every new customer you refer.
        There are no limits, and payouts are sent monthly.
      </p>

      <div class="affiliate-points">
        <span>✓ 30-day cookie</span>
        <span>✓ Monthly payouts</span>
        <span>✓ Live reporting</span>
      </div>

      <button class="light-button">Activate affiliate account →</button>
    </div>

    <div class="affiliate-visual">
      <span>₹</span>
      <strong>2,500</strong>
      <small>per qualified referral</small>
    </div>
  </section>

  <div class="three-features">
    <div class="panel">
      <span>♧</span>
      <h3>Share your link</h3>
      <p>Use your unique referral link anywhere you have an audience.</p>
    </div>

    <div class="panel">
      <span>♙</span>
      <h3>Refer customers</h3>
      <p>They receive quality hosting and priority onboarding.</p>
    </div>

    <div class="panel">
      <span>▤</span>
      <h3>Earn rewards</h3>
      <p>Track conversions and request a withdrawal anytime.</p>
    </div>
  </div>
</template>