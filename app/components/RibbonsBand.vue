<!-- Le tre fasce: i colori delle tre punte del cappello nel logo (viola, verde acqua, magenta) -->
<template>
  <svg class="block w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 60 C 360 20, 720 110, 1440 30 L1440 120 L0 120 Z" fill="#914bb7" />
    <path d="M0 78 C 380 40, 760 128, 1440 52 L1440 120 L0 120 Z" fill="#01b79c" />
    <path d="M0 96 C 400 62, 780 140, 1440 76 L1440 120 L0 120 Z" fill="#eb2484" />
    <path d="M0 110 C 420 84, 800 150, 1440 98 L1440 120 L0 120 Z" :fill="fill" />
  </svg>
</template>
<script setup lang="ts">withDefaults(defineProps<{ fill?: string }>(), { fill: '#fdfbf5' })</script>
