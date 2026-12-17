<script setup lang="ts">
defineProps<{
  tabs: string[];
  active: string;
}>();

defineEmits<{
  change: [value: string];
}>();
</script>

<template>
  <div class="tabs" role="tablist">
    <button
      v-for="tab in tabs"
      :key="tab"
      :class="{ active: active === tab }"
      @click="$emit('change', tab)"
    >
      {{ tab }}
    </button>
  </div>
</template>
