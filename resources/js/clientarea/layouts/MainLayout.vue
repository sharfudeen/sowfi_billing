<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'

import Header from '../components/Header.vue'
import Sidebar from '../components/Sidebar.vue'
import Footer from '../components/Footer.vue'

const mobileNavOpen = ref(false)

function openMobileNav() {
  mobileNavOpen.value = true
}

function closeMobileNav() {
  mobileNavOpen.value = false
}
</script>

<template>
  <div class="app-shell">
    <Header @open-menu="openMobileNav" />

    <div class="body-shell">
      <Sidebar
        :open="mobileNavOpen"
        @close="closeMobileNav"
      />

      <main class="main-content">
        <RouterView />

        <Footer />
      </main>
    </div>
  </div>
</template>