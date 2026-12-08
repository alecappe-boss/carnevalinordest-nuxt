<template>
  <div>
    <PageHero kicker="Chi sono" due>
      <template #title>Uno spettatore come tanti,<br>con una passione in più</template>
    </PageHero>
    <div class="wrap pt-10 sm:pt-16">
      <div v-reveal class="relative">
        <div class="absolute -inset-2 -z-10 rotate-[-1deg] rounded-[2.2rem] nastro sm:-inset-3" />
        <img src="/img/banner-1000.webp" srcset="/img/banner-1000.webp 1000w, /img/banner.webp 1634w" sizes="(min-width: 1280px) 1216px, 100vw"
          width="1634" height="608" alt="Banner di Carnevali Nordest: carri allegorici, coriandoli e la scritta Eventi, sfilate, tradizioni del Nordest" class="w-full rounded-[2rem] shadow-2xl" />
      </div>
    </div>
    <section class="wrap grid gap-10 py-10 sm:gap-14 sm:py-16 lg:grid-cols-[1fr_1.3fr]">
      <div v-reveal class="mx-auto w-full max-w-[12rem] self-start sm:max-w-xs lg:sticky lg:top-28">
        <LogoMark big class="w-full shadow-2xl ring-8 ring-oro-400/20" />
      </div>
      <div class="space-y-6 text-lg leading-relaxed text-notte-800/90">
        <p v-reveal class="font-display text-3xl font-bold leading-snug text-notte-950">Ho 20 anni e il carnevale è la mia passione da sempre.</p>
        <p v-reveal>Per anni sono andato alle sfilate da semplice spettatore, poi ho iniziato a fare foto e video solo per me. L'11 gennaio 2025 ho aperto la pagina Instagram <b>@carnevali_nordest</b> per condividere quel materiale e dare un senso a ogni ripresa.</p>
        <p v-reveal>Poi sono arrivati il canale YouTube e la pagina Facebook. Questo sito mette in ordine tutto: il calendario delle sfilate, le schede dei gruppi e, anno dopo anno, le foto e i video di ognuno.</p>
        <p v-reveal>Seguo soprattutto le province di Venezia, Treviso e Padova, con incursioni nel Rodigino, nel Vicentino e in Friuli.</p>
        <div v-reveal class="flex flex-wrap gap-3 pt-4">
          <a v-for="s in social" :key="s.label" :href="s.href" target="_blank" rel="noopener" class="btn-scuro">{{ s.label }}</a>
          <NuxtLink to="/contatti" class="btn-oro">Scrivimi</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
<script setup lang="ts">
useSeoMeta({ title: 'Chi sono', description: 'Chi racconta i carnevali del Nordest: dalla passione da spettatore alle foto e ai video di ogni sfilata in Veneto e Friuli.' })
const { social } = useSocial()
</script>
