<template>
  <article v-if="n">
    <PageHero kicker="Notizie">
      <template #title><span class="block max-w-4xl text-4xl sm:text-6xl">{{ n.titolo }}</span></template>
      <template #extra>
        <div class="mt-8 flex flex-wrap items-center gap-3"><CategoriaBadge :c="n.categoria" /><time :datetime="n.data" class="text-white/70">{{ dataLunga(n.data) }}</time></div>
      </template>
    </PageHero>
    <div class="wrap max-w-3xl py-10 sm:py-16">
      <p class="font-display text-2xl font-semibold leading-snug">{{ n.estratto }}</p>
      <p v-for="(p, i) in n.corpo.split(/\n\s*\n/)" :key="i" class="mt-6 text-lg leading-relaxed text-notte-800/90">{{ p }}</p>
      <NuxtLink to="/news" class="btn-scuro mt-12">← Tutte le notizie</NuxtLink>
    </div>
  </article>
</template>
<script setup lang="ts">
const route = useRoute()
const { data: n } = await useFetch(`/api/news/${route.params.slug}`)
if (!n.value) throw createError({ statusCode: 404, statusMessage: 'Notizia non trovata', fatal: true })
useSeoMeta({ title: n.value!.titolo, description: n.value!.estratto })
</script>
