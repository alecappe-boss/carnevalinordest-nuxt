<!-- Riga di una sfilata nel riquadro "Prossima sfilata": paese in grande, provincia in piccolo, tutta cliccabile -->
<template>
  <NuxtLink :to="to" class="group/riga flex items-center justify-between gap-3 rounded-xl px-3 py-2 transition hover:bg-carta-100">
    <span class="min-w-0">
      <span class="block truncate font-display text-xl font-extrabold leading-tight sm:text-2xl">{{ x.comune }}</span>
      <span class="block text-sm text-notte-700/80">prov. {{ x.provincia_nome }}</span>
    </span>
    <svg viewBox="0 0 24 24" class="h-5 w-5 shrink-0 text-magenta-500 transition-transform group-hover/riga:translate-x-1" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  </NuxtLink>
</template>
<script setup lang="ts">defineProps<{ x: { comune: string; provincia_nome: string }; to: string }>()</script>
