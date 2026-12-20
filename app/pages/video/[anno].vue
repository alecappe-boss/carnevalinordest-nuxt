<template>
  <div>
    <PageHero kicker="Video" :title="`Le sfilate del ${anno}`">
      {{ items.length }} video dal canale YouTube, dal più recente.
      <template #extra><NuxtLink to="/video" class="btn-oro mt-10">Tutti gli anni</NuxtLink></template>
    </PageHero>

    <!-- stessa fascia filtri di calendario e gruppi: gli anni -->
    <div class="sticky top-[4.5rem] z-30 border-b border-notte-900/10 bg-carta-50/95 shadow-[0_8px_20px_-14px_rgba(12,20,53,.35)] backdrop-blur-xl">
      <div class="wrap flex items-center gap-3 py-3">
        <span class="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-notte-900">
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
          <span class="sr-only lg:not-sr-only">Anno</span>
        </span>
        <span class="h-7 w-px shrink-0 bg-notte-900/15" aria-hidden="true" />
        <div class="-my-1 flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] lg:gap-2" role="group" aria-label="Scegli l'anno">
          <NuxtLink v-for="a in anni" :key="a" :to="`/video/${a}`" class="inline-flex shrink-0 items-center rounded-full px-3.5 py-2 text-[0.95rem] font-bold ring-2 ring-inset transition" :class="a === anno ? 'bg-notte-900 text-white ring-notte-900 shadow-md' : 'bg-white text-notte-800 ring-notte-900/15 hover:-translate-y-0.5 hover:ring-notte-900/60'">{{ a }}</NuxtLink>
        </div>
      </div>
    </div>

    <section class="wrap py-10 sm:py-14">
      <ul class="grid gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3">
        <li v-for="(v, i) in items" :key="v.id" v-reveal="(i % 3) * 70">
          <button class="card group block w-full overflow-hidden text-left transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(12,20,53,.35)]" @click="aperto = i">
            <div class="aspect-video overflow-hidden"><div class="h-full transition-transform duration-700 group-hover:scale-105"><MediaThumb :item="{ ...v, tipo: 'video' }" /></div></div>
            <div class="p-5">
              <p class="text-xs font-bold uppercase tracking-widest text-magenta-600">{{ dataBreve(v.data) }}</p>
              <p class="mt-2 text-lg font-extrabold leading-snug">{{ v.titolo }}</p>
            </div>
          </button>
        </li>
      </ul>
    </section>
    <MediaLightbox v-model="aperto" :items="items" />
  </div>
</template>
<script setup lang="ts">
const route = useRoute()
const anno = computed(() => Number(route.params.anno))
const { data: video } = await useFetch('/api/video')
const items = computed(() => (video.value ?? []).filter((v: any) => v.anno === anno.value).map((v: any) => ({ ...v, yt: v.id })))
const anni = computed(() => [...new Set((video.value ?? []).map((v: any) => v.anno as number))].sort((a, b) => b - a))
if (!items.value.length) throw createError({ statusCode: 404, statusMessage: 'Nessun video per questo anno', fatal: true })
useSeoMeta({ title: `Video delle sfilate ${anno.value}`, description: `Video delle sfilate di carnevale del ${anno.value} in Veneto e Friuli.` })
const aperto = ref<number | null>(null)
</script>
