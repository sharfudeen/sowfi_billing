<script setup lang="ts">
import { RouterLink } from 'vue-router'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-left">
        <p>
          © {{ currentYear }} SowfiHost. All rights reserved.
        </p>
      </div>

      <div class="footer-links">
        <RouterLink to="/privacy-policy">
          Privacy Policy
        </RouterLink>

        <RouterLink to="/terms">
          Terms & Conditions
        </RouterLink>

        <RouterLink to="/contact">
          Contact
        </RouterLink>
      </div>
    </div>
  </footer>
</template>