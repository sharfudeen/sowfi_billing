<script setup lang="ts">
withDefaults(defineProps<{
  tone?: "green" | "amber" | "red" | "blue" | "gray";
}>(), {
  tone: "green"
});
</script>

<template>
  <span class="badge" :class="`badge-${tone}`">
    <i></i>
    <slot />
  </span>
</template>