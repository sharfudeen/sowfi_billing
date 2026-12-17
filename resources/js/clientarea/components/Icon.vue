<script setup lang="ts">
import type { PropType } from "vue";

const props = defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 20 }
});

const paths: Record<string, string[]> = {
  home: ["M3 11 12 3l9 8", "M5 10v10h14V10", "M9 20v-6h6v6"],
  server: ["M3 4h18v6H3z", "M3 14h18v6H3z", "M7 7h.01", "M7 17h.01"],
  globe: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18", "M3 12h18", "M12 3c4 4 4 14 0 18"],
  invoice: ["M6 3h10l3 3v15H6z", "M16 3v4h4", "M9 12h6", "M9 16h6"],
  ticket: ["M4 7h16v4a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"],
  bell: ["M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9", "M10 21h4"],
  chevron: ["m8 10 4 4 4-4"],
  arrow: ["M5 12h14", "m14 7 5 5-5 5"],
  plus: ["M12 5v14", "M5 12h14"],
  external: ["M14 4h6v6", "M20 4l-9 9", "M18 13v6H5V6h6"],
  shield: ["M12 3 5 6v5c0 4.6 2.8 8.4 7 10 4.2-1.6 7-5.4 7-10V6z", "m9 12 2 2 4-4"],
  users: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 7a4 4 0 1 0 0-8", "M19 8v6"],
  mail: ["M3 5h18v14H3z", "m3 7 9 6 9-6"],
  card: ["M3 5h18v14H3z", "M3 10h18", "M7 15h3"],
  contact: ["M12 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8", "M4 21a8 8 0 0 1 16 0"],
  logout: ["M10 5H4v14h6", "m14 8 4 4-4 4", "M18 12H8"],
  clock: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18", "M12 7v5l3 2"],
  check: ["m5 12 4 4L19 6"],
  search: ["M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14", "m15 15 6 6"],
  menu: ["M4 7h16", "M4 12h16", "M4 17h16"],
  x: ["m6 6 12 12", "M18 6 6 18"],
  more: ["M5 12h.01", "M12 12h.01", "M19 12h.01"],
  megaphone: ["m3 11 15-6v14L3 13z", "M7 14l2 6h4l-2-7"],
  affiliate: ["M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8", "M16 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8", "M16 20a4 4 0 1 0 0-8 4 4 0 0 0 0 8"],
  settings: ["M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8", "M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1A8 8 0 0 0 15 6l-.3-2.6h-4L10.3 6a8 8 0 0 0-1.6.9l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.2l-2 1.6 2 3.4 2.4-1a8 8 0 0 0 1.6.9l.4 2.6h4L15 18a8 8 0 0 0 1.6-.9l2.4 1 2-3.4-2-1.6a7 7 0 0 0 0-1.1Z"]
};

const iconPaths = paths[props.name] || paths.home;
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-for="(path, index) in iconPaths" :key="index" :d="path" />
  </svg>
</template>
