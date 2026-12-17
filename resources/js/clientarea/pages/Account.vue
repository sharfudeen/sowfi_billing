<script setup lang="ts">
import { reactive } from "vue";
import PageHead from "../components/PageHead.vue";
import Field from "../components/Field.vue";

const profile = reactive({
  firstName: "Priya",
  lastName: "Sharma",
  email: "priya@tulipworks.in",
  phone: "+91 98765 43210",
  company: "Tulip Works Pvt. Ltd.",
  address: "18, Indiranagar Main Road",
  city: "Bengaluru",
  state: "Karnataka",
  country: "India",
  pincode: "560038",
  gstin: "29AAECT1234R1ZP"
});

function save() {
  alert("Profile changes saved locally.");
}
</script>

<template>
  <PageHead
    title="Personal information"
    description="Keep your profile and billing information up to date."
  />

  <form class="form-stack" @submit.prevent="save">
    <section class="panel form-panel">
      <div class="section-title">
        <span>♙</span>
        <div>
          <h2>Personal information</h2>
          <p>Basic details used across your account.</p>
        </div>
      </div>

      <div class="form-grid">
        <Field v-model="profile.firstName" label="First name" />
        <Field v-model="profile.lastName" label="Last name" />
        <Field v-model="profile.email" label="Email address" type="email" />
        <Field v-model="profile.phone" label="Phone number" />
        <label class="field">
          <span>Language</span>
          <select><option>English</option><option>Hindi</option></select>
        </label>
      </div>
    </section>

    <section class="panel form-panel">
      <div class="section-title">
        <span>▤</span>
        <div>
          <h2>Billing address</h2>
          <p>Used on invoices and tax documents.</p>
        </div>
      </div>

      <div class="form-grid">
        <Field v-model="profile.company" label="Company name" />
        <Field v-model="profile.address" label="Address line 1" />
        <Field v-model="profile.city" label="City" />
        <Field v-model="profile.state" label="State / Region" />
        <Field v-model="profile.country" label="Country" />
        <Field v-model="profile.pincode" label="Pincode" />
        <Field v-model="profile.gstin" label="Tax ID / GSTIN" />
      </div>
    </section>

    <section class="panel form-panel">
      <h2>A little more about you</h2>
      <div class="form-grid">
        <label class="field">
          <span>How did you find us?</span>
          <select>
            <option>Search engine</option>
            <option>Friend or colleague</option>
            <option>Social media</option>
          </select>
        </label>
        <label class="field field-wide">
          <span>Suggestions or feedback</span>
          <textarea rows="4" placeholder="Tell us what we could do better..." />
        </label>
      </div>
    </section>

    <div class="form-actions">
      <button type="reset" class="secondary-button">Cancel</button>
      <button type="submit" class="primary-button">Save changes</button>
    </div>
  </form>
</template>