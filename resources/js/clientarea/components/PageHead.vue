<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
}>();
</script>

<template>
  <div class="page-head">
    <div>
      <span class="eyebrow">Client area</span>
      <h1>{{ title }}</h1>
      <p>{{ description }}</p>
    </div>
    <slot name="action" />
  </div>
</template>
