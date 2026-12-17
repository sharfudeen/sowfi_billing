<script setup lang="ts">
withDefaults(defineProps<{
  label: string;
  modelValue?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}>(), {
  type: "text",
  modelValue: "",
  required: false
});

defineEmits<{
  "update:modelValue": [value: string];
}>();
</script>

<template>
  <label class="field">
    <span>{{ label }}</span>
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
  </label>
</template>
