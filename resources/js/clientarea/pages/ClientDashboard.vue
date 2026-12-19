<script setup lang="ts">
import { RouterLink } from "vue-router";
import { ROUTES } from "../constants/routes";
import PageHead from "../components/PageHead.vue";
import Badge from "../components/Badge.vue";
import Icon from "../components/Icon.vue";


const stats = [
  { icon: "server", value: "03", label: "Active services", path: ROUTES["ClientServices"], tone: "violet" },
  { icon: "globe", value: "07", label: "Active domains", path: ROUTES["ClientDomains"], tone: "blue" },
  { icon: "invoice", value: "01", label: "Due invoice", path: ROUTES["ClientInvoices"], tone: "amber" },
  { icon: "ticket", value: "02", label: "Open tickets", path: ROUTES["SupportTickets"], tone: "coral" }
];

const services = [
  ["SowfiCloud Pro", "sowfistudio.com", "18 Sep 2025", "₹4,799/yr", "server"],
  ["Managed WordPress", "tulipworks.in", "06 Nov 2025", "₹2,499/yr", "globe"],
  ["SiteGuard Security", "sowfistudio.com", "18 Sep 2025", "₹899/yr", "shield"]
];

const announcements = [
  ["Product update", "Introducing faster NVMe storage on every cloud plan", "May 24, 2025"],
  ["Offer", "Save 30% when you renew for two years", "May 18, 2025"],
  ["Network update", "Scheduled maintenance for our Mumbai region", "May 12, 2025"]
];
</script>

<template>
  <PageHead
    title="Good morning, Priya."
    description="Here’s what’s happening with your SowfiHost account today."
  >
    <template #action>
      <RouterLink :to="ROUTES['Cart']" class="primary-button">
        <Icon name="plus" /> Order new service
      </RouterLink>
    </template>
  </PageHead>

  <section class="stats-grid">
    <RouterLink
      v-for="stat in stats"
      :key="stat.label"
      :to="stat.path"
      class="stat-card"
      :class="`tone-${stat.tone}`"
    >
      <div class="stat-icon"><Icon :name="stat.icon" /></div>
      <div>
        <strong>{{ stat.value }}</strong>
        <span>{{ stat.label }}</span>
      </div>
      <Icon name="arrow" />
    </RouterLink>
  </section>

  <div class="dashboard-grid">
    <section class="panel services-panel">
      <div class="panel-heading">
        <div>
          <h2>Products & services</h2>
          <p>Your active hosting services</p>
        </div>
        <RouterLink :to="ROUTES['ClientServices']">
          View all <Icon name="arrow" />
        </RouterLink>
      </div>

      <div class="service-list">
        <div v-for="service in services" :key="service[0]" class="service-row">
          <span class="service-icon violet">
            <Icon :name="service[4]" />
          </span>
          <div class="service-name">
            <strong>{{ service[0] }}</strong>
            <span>{{ service[1] }}</span>
          </div>
          <div class="service-meta">
            <span>Renews {{ service[2] }}</span>
            <Badge>Active</Badge>
          </div>
          <strong class="service-price">{{ service[3] }}</strong>
        </div>
      </div>
    </section>

    <section class="panel domain-panel">
      <div class="panel-heading">
        <div>
          <h2>Domains</h2>
          <p>Registration overview</p>
        </div>
        <RouterLink :to="ROUTES['ClientDomains']">Manage →</RouterLink>
      </div>

      <div class="donut-wrap">
        <div class="donut">
          <div><strong>7</strong><span>Total</span></div>
        </div>
        <div class="legend">
          <div><i class="green"></i><span>Active</span><strong>5</strong></div>
          <div><i class="blue"></i><span>Transferred</span><strong>1</strong></div>
          <div><i class="amber"></i><span>Expiring soon</span><strong>1</strong></div>
        </div>
      </div>

      <div class="expiry-note">
        <Icon name="clock" />
        <div>
          <strong>pixelgrove.co expires in 12 days</strong>
          <span>Enable auto-renewal to keep it protected.</span>
        </div>
        <RouterLink :to="ROUTES['ClientDomains']">Renew</RouterLink>
      </div>
    </section>

    <section class="panel announcement-panel">
      <div class="panel-heading">
        <div>
          <h2>Latest announcements</h2>
          <p>News and updates from SowfiHost</p>
        </div>
        <RouterLink :to="ROUTES['Announcements']">See all →</RouterLink>
      </div>

      <article v-for="item in announcements" :key="item[1]" class="announcement">
        <span class="announcement-icon blue"><Icon name="megaphone" /></span>
        <div>
          <small>{{ item[0] }} · {{ item[2] }}</small>
          <h3>{{ item[1] }}</h3>
        </div>
      </article>
    </section>

    <section class="review-card">
      <div class="quote-mark">“</div>
      <span>Enjoying SowfiHost?</span>
      <h2>Share your experience</h2>
      <p>Your review helps independent businesses discover hosting they can trust.</p>
      <div class="stars">★★★★★</div>
      <a target="_blank" href="https://g.page/r/Cdy31CEMSMNbEBM/review" rel="noopener noreferrer"><button>Leave a review <Icon name="external" /></button></a>
    </section>
  </div>
</template>