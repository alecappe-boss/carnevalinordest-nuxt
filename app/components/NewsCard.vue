<template>
  <NuxtLink :to="`/news/${n.slug}`" class="card group flex h-full flex-col p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(12,20,53,.35)]">
    <div class="flex items-center justify-between gap-3">
      <CategoriaBadge :c="n.categoria" />
      <time :datetime="n.data" class="text-sm text-notte-700/80">{{ dataBreve(n.data) }}</time>
    </div>
    <h3 class="mt-5 text-2xl font-extrabold leading-tight transition-colors group-hover:text-magenta-600">{{ n.titolo }}</h3>
    <p class="mt-3 flex-1 text-notte-700/80">{{ n.estratto }}</p>
    <span class="mt-6 inline-flex items-center gap-2 font-bold text-notte-900">Leggi
      <svg viewBox="0 0 24 24" class="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    </span>
  </NuxtLink>
</template>
<script setup lang="ts">defineProps<{ n: { slug: string; titolo: string; data: string; categoria: string; estratto: string } }>()</script>
