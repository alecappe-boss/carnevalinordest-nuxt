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
          <button class="group relative block aspect-[16/9] w-full overflow-hidden rounded-3xl text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl" @click="annoAperto = a.anno">
            <div class="absolute inset-0 transition-transform duration-700 group-hover:scale-105"><div class="h-full" :class="ingrandite.includes((a.items.find((v) => v.copertina) ?? a.items[0]).id) ? 'origin-top scale-[1.16]' : ''"><MediaThumb :item="{ ...(a.items.find((v) => v.copertina) ?? a.items[0]), tipo: 'foto' }" /></div></div>
            <div class="absolute inset-0 bg-notte-950/45 transition group-hover:bg-notte-950/30" />
            <div class="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <p class="font-display text-7xl font-extrabold leading-none drop-shadow-lg sm:text-8xl">{{ a.anno }}</p>
              <p class="mt-3 text-sm font-semibold text-white/90">{{ a.items.length }} video</p>
            </div>
          </button>
        </li>
      </ul>
      <p v-if="!perAnno.length" class="rounded-3xl bg-carta-100 p-8 text-notte-700/80">I video sono in arrivo.</p>
    </section>

    <!-- GALLERIA DELL'ANNO -->
    <Teleport to="body">
      <Transition enter-from-class="opacity-0" leave-to-class="opacity-0" enter-active-class="transition duration-200" leave-active-class="transition duration-150">
        <div v-if="corrente" class="fixed inset-0 z-[80] overflow-y-auto bg-carta-50" role="dialog" aria-modal="true" :aria-label="`Video ${corrente.anno}`">
          <div class="sticky top-0 z-10 border-b border-notte-900/10 bg-carta-50/90 backdrop-blur-xl">
            <div class="wrap flex items-center justify-between gap-4 py-3">
              <p class="truncate font-display text-xl font-extrabold sm:text-2xl">Video <span class="text-magenta-500">{{ corrente.anno }}</span> <span class="font-sans text-base font-semibold text-notte-700/80">· {{ corrente.items.length }}</span></p>
              <button class="btn-scuro !px-4 !py-2" @click="annoAperto = null">Chiudi
                <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
          </div>
          <div class="wrap py-8 sm:py-12">
            <ul class="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              <li v-for="(v, i) in corrente.items" :key="v.id">
                <button class="group block w-full text-left" @click="aperto = i">
                  <div class="aspect-video overflow-hidden rounded-2xl"><div class="h-full transition-transform duration-700 group-hover:scale-105"><MediaThumb :item="{ ...v, tipo: 'video' }" /></div></div>
                  <p class="mt-2 text-sm font-bold leading-snug group-hover:text-magenta-600 sm:mt-3 sm:text-base">{{ v.titolo }}</p>
                </button>
                <p class="mt-1 text-xs font-bold uppercase tracking-wider text-notte-700/80">{{ dataBreve(v.data) }}</p>
              </li>
            </ul>
          </div>
        </div>
      </Transition>
    </Teleport>
    <MediaLightbox v-model="aperto" :items="corrente?.items ?? []" />
  </div>
</template>
<script setup lang="ts">
useSeoMeta({ title: 'Video delle sfilate di carnevale', description: 'Video delle sfilate di carnevale in Veneto e Friuli, ordinati per anno: Venezia, Treviso, Padova, Friuli e dintorni.' })
const { data: video } = await useFetch('/api/video')
// copertine con una scritta di un programma di montaggio nell'angolo in basso: si ingrandiscono per farla uscire
const ingrandite = ['Si_5pjkVe6w']
const annoAperto = ref<number | null>(null)
const aperto = ref<number | null>(null)
const perAnno = computed(() => {
  const m = new Map<number, any[]>(); for (const v of video.value ?? []) m.set(v.anno, [...(m.get(v.anno) ?? []), { ...v, yt: v.id }])
  return [...m].map(([anno, items]) => ({ anno, items }))
})
const corrente = computed(() => perAnno.value.find((a) => a.anno === annoAperto.value))
// la galleria blocca lo scorrimento della pagina; Esc la chiude (se non c'è l'ingrandimento aperto)
watch(annoAperto, (v) => { aperto.value = null; document.documentElement.style.overflow = v === null ? '' : 'hidden' })
watch(aperto, (v) => { if (v === null && annoAperto.value !== null) document.documentElement.style.overflow = 'hidden' })
const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && annoAperto.value !== null && aperto.value === null) annoAperto.value = null }
onMounted(() => addEventListener('keydown', esc, true))
onBeforeUnmount(() => { removeEventListener('keydown', esc, true); document.documentElement.style.overflow = '' })
</script>
