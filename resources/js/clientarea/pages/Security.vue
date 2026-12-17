<script setup lang="ts">
import { ref } from "vue";
import PageHead from "../components/PageHead.vue";

const loginAlerts = ref(true);
const sessionTimeout = ref(true);
const currentPassword = ref("");
const newPassword = ref("");
const confirmPassword = ref("");

function updatePassword() {
  if (!currentPassword.value || !newPassword.value) {
    alert("Please enter your passwords.");
    return;
  }

  if (newPassword.value !== confirmPassword.value) {
    alert("Passwords do not match.");
    return;
  }

  alert("Password update requested. Connect your backend API to complete it.");
}
</script>

<template>
  <PageHead
    title="Account Security"
    description="Protect your account with a strong password and additional verification."
  />

  <div class="security-grid">
    <section class="panel form-panel">
      <div class="section-title">
        <span>♢</span>
        <div>
          <h2>Change password</h2>
          <p>Keep your account protected.</p>
        </div>
      </div>

      <form class="single-form" @submit.prevent="updatePassword">
        <label class="field">
          <span>Current password</span>
          <input v-model="currentPassword" type="password" required />
        </label>

        <label class="field">
          <span>New password</span>
          <input v-model="newPassword" type="password" required minlength="8" />
        </label>

        <label class="field">
          <span>Confirm new password</span>
          <input v-model="confirmPassword" type="password" required />
        </label>

        <button class="primary-button">Update password</button>
      </form>
    </section>

    <div class="security-stack">
      <section class="panel security-card">
        <span class="security-graphic">♢</span>
        <div>
          <span class="badge badge-amber">Recommended</span>
          <h2>Two-factor authentication</h2>
          <p>Add an extra layer of protection using an authenticator app.</p>
          <button class="primary-button">Enable 2FA</button>
        </div>
      </section>

      <section class="panel setting-list">
        <h2>Security settings</h2>

        <div>
          <span>
            <strong>Login alerts</strong>
            <small>Get notified about new sign-ins</small>
          </span>
          <label class="switch">
            <input v-model="loginAlerts" type="checkbox" />
            <i></i>
          </label>
        </div>

        <div>
          <span>
            <strong>Session timeout</strong>
            <small>Sign out after 30 minutes of inactivity</small>
          </span>
          <label class="switch">
            <input v-model="sessionTimeout" type="checkbox" />
            <i></i>
          </label>
        </div>
      </section>
    </div>
  </div>
</template>