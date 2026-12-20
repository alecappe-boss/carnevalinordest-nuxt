<template>
  <div>
    <PageHero kicker="Video" title="Le sfilate in movimento">
      Tutti i video sono sul canale YouTube. Qui li trovi ordinati per anno.
      <template #extra><a href="https://www.youtube.com/@carnevali-nordest" target="_blank" rel="noopener" class="btn-oro mt-10">Apri il canale YouTube</a></template>
    </PageHero>
    <!-- una card per ogni anno: al clic si apre la galleria dei video -->
    <section class="wrap py-10 sm:py-16">
      <ul class="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        <li v-for="(a, i) in perAnno" :key="a.anno" v-reveal="(i % 3) * 70">
          <NuxtLink :to="`/video/${a.anno}`" class="group relative block aspect-[16/9] w-full overflow-hidden rounded-3xl text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div class="absolute inset-0 transition-transform duration-700 group-hover:scale-105"><div class="h-full" :class="ingrandite.includes((a.items.find((v) => v.copertina) ?? a.items[0]).id) ? 'origin-top scale-[1.16]' : ''"><MediaThumb :item="{ ...(a.items.find((v) => v.copertina) ?? a.items[0]), tipo: 'foto' }" /></div></div>
            <div class="absolute inset-0 bg-notte-950/45 transition group-hover:bg-notte-950/30" />
            <div class="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <p class="font-display text-7xl font-extrabold leading-none drop-shadow-lg sm:text-8xl">{{ a.anno }}</p>
              <p class="mt-3 text-sm font-semibold text-white/90">{{ a.items.length }} video</p>
            </div>
          </NuxtLink>
        </li>
      </ul>
      <p v-if="!perAnno.length" class="rounded-3xl bg-carta-100 p-8 text-notte-700/80">I video sono in arrivo.</p>
    </section>

  </div>
</template>
<script setup lang="ts">
useSeoMeta({ title: 'Video delle sfilate di carnevale', description: 'Video delle sfilate di carnevale in Veneto e Friuli, ordinati per anno: Venezia, Treviso, Padova, Friuli e dintorni.' })
const { data: video } = await useFetch('/api/video')
// copertine con una scritta di un programma di montaggio nell'angolo in basso: si ingrandiscono per farla uscire
const ingrandite = ['Si_5pjkVe6w']
const perAnno = computed(() => {
  const m = new Map<number, any[]>(); for (const v of video.value ?? []) m.set(v.anno, [...(m.get(v.anno) ?? []), { ...v, yt: v.id }])
  return [...m].map(([anno, items]) => ({ anno, items }))
})
</script>
