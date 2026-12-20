<template>
  <div>
    <PageHero kicker="Gruppi e carri" title="Chi fa il carnevale">
      Storia, anno di fondazione e, per ogni stagione, le foto e i video di ogni gruppo che sfila tra Veneto e Friuli.
      <template #extra>
        <label class="relative mt-10 block max-w-xl">
          <span class="sr-only">Cerca un gruppo o un paese</span>
          <svg viewBox="0 0 24 24" class="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-notte-700/80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input v-model="q" type="search" placeholder="Cerca un gruppo o un paese…" class="w-full rounded-full bg-white py-4 pl-14 pr-6 text-lg text-notte-950 shadow-xl outline-none placeholder:text-notte-700/80 focus:ring-4 focus:ring-oro-500/60" />
        </label>
      </template>
    </PageHero>

    <FiltroProvince v-model="prov" :opzioni="filtri" />

    <div class="wrap py-10 sm:py-14">
      <p class="mb-8 font-semibold text-notte-700/80" aria-live="polite">{{ lista.length }} {{ lista.length === 1 ? 'gruppo' : 'gruppi' }}</p>
      <TransitionGroup tag="ul" class="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3" move-class="transition duration-500" enter-from-class="opacity-0 scale-95" enter-active-class="transition duration-300" leave-active-class="hidden">
        <li v-for="g in lista" :key="g.slug">
          <!-- su telefono: riga compatta con miniatura a sinistra; da tablet: scheda con foto in alto -->
          <NuxtLink :to="`/gruppi/${g.slug}`" class="card group flex items-center overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(12,20,53,.45)] sm:block">
            <div class="relative aspect-square w-28 shrink-0 self-stretch overflow-hidden sm:aspect-[16/10] sm:w-auto">
              <div class="h-full transition-transform duration-700 group-hover:scale-105"><MediaThumb :item="{ tipo: 'foto', titolo: g.nome, url: g.foto, tonalita: hueOf(g.slug), senzaEtichetta: true }" /></div>
              <span v-if="g.n_media" class="absolute bottom-4 right-4 hidden rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-notte-900 backdrop-blur sm:inline">{{ g.n_media }} foto e video</span>
            </div>
            <div class="min-w-0 px-4 py-3 sm:p-6">
              <p class="truncate text-[11px] font-bold uppercase tracking-widest text-magenta-600 sm:text-xs">{{ g.comune || 'Gruppo di carnevale' }}<span v-if="g.provincia_nome" class="hidden sm:inline"> · {{ g.provincia_nome }}</span></p>
              <h2 class="mt-1 text-xl font-extrabold leading-tight sm:mt-2 sm:text-2xl">{{ g.nome }}</h2>
              <p class="mt-1 text-sm text-notte-700/80 sm:mt-2 sm:text-base"><template v-if="g.fondazione">Dal {{ g.fondazione }}</template><template v-else-if="g.instagram">@{{ g.instagram }}</template><span v-else-if="g.facebook" class="inline-flex items-center gap-1.5"><svg viewBox="0 0 24 24" class="h-4 w-4 fill-current" aria-hidden="true"><path :d="fbIcon" /></svg>Facebook</span><template v-else-if="g.sito">{{ g.sito.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '') }}</template><template v-else>Fondazione da scoprire</template><span v-if="g.n_media" class="sm:hidden"> · {{ g.n_media }} foto e video</span></p>
            </div>
          </NuxtLink>
        </li>
      </TransitionGroup>
      <p v-if="!lista.length" class="py-16 text-center text-lg text-notte-700/80">Nessun gruppo trovato. Prova con un altro nome o paese.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({ title: 'Gruppi e carri di carnevale', description: 'I gruppi carristi del Veneto e del Friuli: storia, anno di fondazione, sfilate e galleria di foto e video per ogni stagione.' })
const [{ data: gruppi }, { data: province }] = await Promise.all([useFetch('/api/gruppi'), useFetch('/api/province')])
const fbIcon = useSocial().social.find(s => s.label === 'Facebook')?.icon
const q = ref(''), prov = ref('tutte')
// ordine dell'API province: prima Venezia, Treviso, Padova; solo le province che hanno gruppi
const filtri = computed(() => [
  { slug: 'tutte', nome: 'Tutte', n: gruppi.value?.length ?? 0 },
  ...(province.value ?? []).filter((p: any) => gruppi.value?.some((g: any) => g.provincia === p.slug)).map((p: any) => ({ slug: p.slug, nome: p.nome, n: gruppi.value!.filter((g: any) => g.provincia === p.slug).length })),
])
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
const lista = computed(() => (gruppi.value ?? []).filter((g: any) =>
  (prov.value === 'tutte' || g.provincia === prov.value) && (!q.value || norm(`${g.nome} ${g.comune}`).includes(norm(q.value)))))
</script>
