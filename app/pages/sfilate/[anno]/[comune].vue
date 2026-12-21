<template>
  <div v-if="s">
    <PageHero :kicker="`Sfilata ${s.anno} · ${s.provincia_nome}`">
      <template #title>{{ s.comune }}</template>
      {{ dataLunga(dataEff) }}<template v-if="s.orario"> · partenza ore {{ s.orario }}</template>
      <template #extra>
        <div class="mt-8 flex flex-wrap items-center gap-3">
          <StatoBadge :stato="s.stato" />
          <NuxtLink :to="`/calendario/${s.anno}?provincia=${s.provincia}`" class="chip px-4 py-2 text-white/80 ring-1 ring-inset ring-white/20 hover:ring-white/60">← Calendario {{ s.anno }}</NuxtLink>
        </div>
      </template>
    </PageHero>

    <div class="wrap grid gap-10 py-10 sm:py-16 lg:gap-14" :class="mostraLocandina ? 'lg:grid-cols-[minmax(0,20rem)_1fr]' : ''">
      <!-- locandina -->
      <div v-if="mostraLocandina" v-reveal class="mx-auto w-full max-w-xs self-start lg:sticky lg:top-28 lg:max-w-none">
        <div class="aspect-[3/4] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-notte-900/10">
          <img v-if="s.locandina" :src="s.locandina" :alt="`Locandina del Carnevale di ${s.comune} ${s.anno}`" class="h-full w-full object-cover" />
          <div v-else class="relative h-full w-full">
            <MediaThumb :item="{ tipo: 'foto', titolo: 'Locandina', url: null, tonalita: hueOf(s.comune_slug), senzaEtichetta: true }" />
            <p class="absolute inset-x-0 bottom-6 text-center text-sm font-bold uppercase tracking-widest text-white/90">Locandina in arrivo</p>
          </div>
        </div>
      </div>

      <div class="space-y-10">
        <p v-if="s.stato === 'rinviata' && s.nuova_data" class="rounded-2xl bg-oro-100 px-5 py-4 text-lg font-semibold text-[#6b4f00]">
          Rinviata. Nuova data: {{ dataLunga(s.nuova_data) }}<span v-if="s.note" class="font-normal"> — {{ s.note }}</span>
        </p>

        <section v-reveal>
          <h2 class="font-display text-3xl font-extrabold">Quando</h2>
          <dl class="mt-4 grid gap-4 sm:grid-cols-2">
            <div class="card p-5"><dt class="kicker text-magenta-600">Data</dt><dd class="mt-1 text-xl font-bold first-letter:uppercase">{{ dataLunga(dataEff) }}</dd></div>
            <div v-if="s.orario" class="card p-5"><dt class="kicker text-magenta-600">Partenza</dt><dd class="mt-1 text-xl font-bold">ore {{ s.orario }}</dd></div>
          </dl>
        </section>

        <section v-for="b in blocchi.filter((x) => x.testo || s.stato !== 'svolta')" :key="b.titolo" v-reveal>
          <h2 class="font-display text-3xl font-extrabold">{{ b.titolo }}</h2>
          <p v-if="b.testo" class="mt-4 max-w-2xl whitespace-pre-line text-lg leading-relaxed text-notte-800/90">{{ b.testo }}</p>
          <p v-else class="mt-4 rounded-2xl bg-carta-100 px-5 py-4 text-notte-700/80">Informazioni in arrivo: verranno aggiunte appena l'organizzazione le comunica.</p>
        </section>

        <a v-if="s.mappa" v-reveal :href="s.mappa" target="_blank" rel="noopener" class="btn-scuro inline-flex">Apri il percorso su Google Maps</a>

        <section v-if="s.gruppi.length" v-reveal>
          <h2 class="font-display text-3xl font-extrabold">Gruppi che sfilano</h2>
          <div class="mt-4 flex flex-wrap gap-2">
            <NuxtLink v-for="g in s.gruppi" :key="g.slug" :to="`/gruppi/${g.slug}`" class="chip bg-notte-100/70 px-4 py-2 text-notte-800 hover:bg-notte-900 hover:text-white">{{ g.nome }}</NuxtLink>
          </div>
        </section>

        <section v-if="elementi.length" v-reveal>
          <h2 class="font-display text-3xl font-extrabold">Foto e video</h2>
          <ul class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <li v-for="(m, i) in elementi" :key="m.id">
              <button class="block aspect-[4/3] w-full overflow-hidden rounded-2xl" :aria-label="`Apri: ${m.titolo}`" @click="aperto = i"><MediaThumb :item="m" /></button>
            </li>
          </ul>
        </section>
      </div>
    </div>
    <MediaLightbox v-model="aperto" :items="elementi" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { data: s } = await useFetch(`/api/sfilata/${route.params.anno}/${route.params.comune}`)
if (!s.value) throw createError({ statusCode: 404, statusMessage: 'Sfilata non trovata', fatal: true })
const dataEff = computed(() => s.value!.nuova_data && s.value!.stato === 'rinviata' ? s.value!.nuova_data : s.value!.data)
const elementi = computed(() => [
  ...s.value!.video.map((v) => ({ id: `yt-${v.id}`, yt: v.id, tipo: 'video', titolo: v.titolo, url: `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`, tonalita: 0 })),
  ...s.value!.media,
])
const mostraLocandina = computed(() => !!s.value!.locandina || s.value!.stato !== 'svolta')
const aperto = ref<number | null>(null)
const blocchi = computed(() => [
  { titolo: 'Percorso', testo: s.value!.percorso },
])
// dati strutturati «Event» solo per sfilate vere: quelle di prova non vanno segnalate a Google
const site = useSiteConfig()
if (!s.value.demo) useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Event', name: s.value.titolo, startDate: s.value.data, eventStatus: s.value.stato === 'annullata' ? 'https://schema.org/EventCancelled' : s.value.stato === 'rinviata' ? 'https://schema.org/EventRescheduled' : 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: s.value.comune, address: { '@type': 'PostalAddress', addressLocality: s.value.comune, addressCountry: 'IT' } }, url: `${site.url}/sfilate/${s.value.anno}/${s.value.comune_slug}` }) }] })
useSeoMeta({
  title: `Carnevale di ${s.value.comune} ${s.value.anno}`,
  description: `Sfilata di carnevale a ${s.value.comune} (${s.value.provincia_nome}) nel ${s.value.anno}: ${dataLunga(dataEff.value)}${s.value.orario ? `, partenza ore ${s.value.orario}` : ''}.`,
})
</script>
