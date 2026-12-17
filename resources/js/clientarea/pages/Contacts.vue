
<script setup lang="ts">
import { ref } from "vue";
import PageHead from "../components/PageHead.vue";

const contacts = ref([
  { name: "Priya Sharma", email: "priya@tulipworks.in", phone: "+91 98765 43210", location: "Bengaluru, Karnataka", role: "Primary" },
  { name: "Arjun Kumar", email: "arjun@tulipworks.in", phone: "+91 98712 00642", location: "Bengaluru, Karnataka", role: "Technical" },
  { name: "Meera Iyer", email: "accounts@tulipworks.in", phone: "+91 98450 11220", location: "Mumbai, Maharashtra", role: "Billing" }
]);

function addContact() {
  const name = prompt("Enter contact name");
  if (!name?.trim()) return;

  const email = prompt("Enter email address");
  if (!email?.trim()) return;

  contacts.value.push({
    name,
    email,
    phone: "Not provided",
    location: "Not provided",
    role: "Additional"
  });
}
</script>

<template>
  <PageHead
    title="Contacts"
    description="Manage people associated with your hosting account."
  >
    <template #action>
      <button class="primary-button" @click="addContact">+ Add contact</button>
    </template>
  </PageHead>

  <div class="contact-grid">
    <article v-for="(contact, index) in contacts" :key="contact.email" class="panel contact-card">
      <div class="avatar initials">{{ contact.name.split(" ").map(n => n[0]).join("") }}</div>

      <div class="contact-head">
        <div>
          <h2>{{ contact.name }}</h2>
          <span class="badge" :class="index === 0 ? 'badge-blue' : 'badge-gray'">
            {{ contact.role }}
          </span>
        </div>
        <button>•••</button>
      </div>

      <div class="contact-details">
        <span>✉ {{ contact.email }}</span>
        <span>♙ {{ contact.phone }}</span>
        <span>◎ {{ contact.location }}</span>
      </div>

      <button class="secondary-button">Edit contact</button>
    </article>
  </div>
</template>