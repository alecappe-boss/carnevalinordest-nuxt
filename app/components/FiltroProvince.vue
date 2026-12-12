<!-- Barra dei filtri per provincia, fissa sotto l'intestazione: usata da calendario e gruppi -->
<template>
  <div class="sticky top-[4.5rem] z-30 border-b border-notte-900/10 bg-carta-50/95 shadow-[0_8px_20px_-14px_rgba(12,20,53,.35)] backdrop-blur-xl">
    <div class="wrap flex items-center gap-3 py-3">
      <span class="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-notte-900">
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18l-7 8v6l-4 2v-8z" /></svg>
        <span class="sr-only lg:not-sr-only">Provincia</span>
      </span>
      <span class="h-7 w-px shrink-0 bg-notte-900/15" aria-hidden="true" />
      <div class="-my-1 flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] lg:gap-2 lg:overflow-visible" role="group" aria-label="Filtra per provincia">
        <button v-for="o in opzioni" :key="o.slug" type="button" class="inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-[0.9rem] font-bold ring-2 lg:px-2.5 lg:text-sm xl:px-3.5 xl:py-2 xl:text-[0.95rem] ring-inset transition"
          :aria-pressed="modelValue === o.slug"
          :class="modelValue === o.slug ? 'bg-notte-900 text-white ring-notte-900 shadow-md' : 'bg-white text-notte-800 ring-notte-900/15 hover:-translate-y-0.5 hover:ring-notte-900/60'"
          @click="emit('update:modelValue', o.slug)">
          <svg v-if="modelValue === o.slug" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          {{ o.nome }}
          <span v-if="o.n !== undefined" class="rounded-full px-2 py-0.5 text-xs font-extrabold" :class="modelValue === o.slug ? 'bg-white/20' : 'bg-notte-900/10 text-notte-700'">{{ o.n }}</span>
        </button>
      </div>
      <button v-if="modelValue !== 'tutte'" type="button" class="hidden shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold text-magenta-600 transition hover:bg-magenta-100 sm:inline-flex" @click="emit('update:modelValue', 'tutte')">
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>Azzera
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
defineProps<{ modelValue: string; opzioni: { slug: string; nome: string; n?: number }[] }>()
const emit = defineEmits<{ 'update:modelValue': [string] }>()
</script>
