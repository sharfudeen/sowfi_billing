
<script setup lang="ts">
import PageHead from "../components/PageHead.vue";

const items = [
  {
    type: "Offer",
    title: "Save 30% on two-year renewals",
    description: "Lock in today’s price and save more on your favorite hosting plan.",
    date: "May 24, 2025"
  },
  {
    type: "Product update",
    title: "Faster NVMe storage is now included",
    description: "All cloud hosting customers now get next-generation NVMe storage at no extra cost.",
    date: "May 18, 2025"
  },
  {
    type: "Network update",
    title: "Scheduled maintenance — Mumbai region",
    description: "Planned network improvements for our Mumbai region.",
    date: "May 12, 2025"
  },
  {
    type: "News",
    title: "SowfiHost earns Trusted Hosting 2025",
    description: "Thank you to our customers for making this recognition possible.",
    date: "May 02, 2025"
  }
];
</script>

<template>
  <PageHead
    title="Announcements"
    description="The latest offers, news, and product updates from SowfiHost."
  />

  <div class="announcements-page">
    <article v-for="(item, index) in items" :key="item.title" class="panel news-card">
      <div class="news-art" :class="`art-${index + 1}`">
        {{ ["★", "▣", "⚙", "✦"][index] }}
      </div>
      <div>
        <small>{{ item.type }} · {{ item.date }}</small>
        <h2>{{ item.title }}</h2>
        <p>{{ item.description }}</p>
        <button>Read announcement →</button>
      </div>
    </article>
  </div>
</template>
