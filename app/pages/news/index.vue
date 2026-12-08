<template>
  <div>
    <PageHero kicker="Notizie" title="Aggiornamenti dalla stagione">
      Nuove sfilate, rinvii, cambi di orario e resoconti delle giornate.
      <template #extra>
        <div class="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filtra per categoria">
          <button v-for="c in cats" :key="c.k" class="chip px-4 py-2 ring-1 ring-inset" :aria-pressed="cat === c.k"
            :class="cat === c.k ? 'bg-oro-500 text-notte-950 ring-oro-500' : 'text-white/80 ring-white/20 hover:ring-white/60'" @click="cat = c.k">{{ c.l }}</button>
        </div>
      </template>
    </PageHero>
    <div class="wrap py-10 sm:py-16">
      <div v-if="primo" v-reveal class="mb-6">
        <NuxtLink :to="`/news/${primo.slug}`" class="group relative block overflow-hidden rounded-[2rem] bg-notte-900 p-8 text-white sm:p-12">
          <div class="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-magenta-500/30 blur-3xl transition-transform duration-700 group-hover:scale-125" />
          <div class="relative flex flex-wrap items-center gap-3"><CategoriaBadge :c="primo.categoria" /><time :datetime="primo.data" class="text-sm text-white/60">{{ dataLunga(primo.data) }}</time></div>
          <h2 class="relative mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">{{ primo.titolo }}</h2>
          <p class="relative mt-4 max-w-2xl text-lg text-white/75">{{ primo.estratto }}</p>
        </NuxtLink>
      </div>
      <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <NewsCard v-for="(n, i) in resto" :key="n.slug" v-reveal="(i % 3) * 80" :n="n" />
      </div>
      <p v-if="!filtrate.length" class="py-16 text-center text-lg text-notte-700/80">Nessuna notizia in questa categoria.</p>
    </div>
  </div>
</template>
<script setup lang="ts">
useSeoMeta({ title: 'Notizie sui carnevali del Nordest', description: 'Rinvii, nuove sfilate, cambi di orario e resoconti dei carnevali in Veneto e Friuli.' })
const { data: news } = await useFetch('/api/news')
const cat = ref('tutte')
const tutteCat = [{ k: 'tutte', l: 'Tutte' }, { k: 'novita', l: 'Novità' }, { k: 'rinvio', l: 'Rinvii' }, { k: 'resoconto', l: 'Resoconti' }, { k: 'avviso', l: 'Avvisi' }]
const cats = computed(() => tutteCat.filter((c) => c.k === 'tutte' || (news.value ?? []).some((n: any) => n.categoria === c.k)))
const filtrate = computed(() => (news.value ?? []).filter((n: any) => cat.value === 'tutte' || n.categoria === cat.value))
const primo = computed(() => filtrate.value[0])
const resto = computed(() => filtrate.value.slice(1))
</script>
