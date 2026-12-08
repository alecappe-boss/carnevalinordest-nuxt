<template>
  <div>
    <PageHero kicker="Calendario sfilate">
      <template #title>Stagione <span class="text-oro-500">{{ anno }}</span></template>
      {{ intro }}
      <template #extra>
        <nav v-if="anni && anni.length > 1" class="mt-10 flex flex-wrap gap-2" aria-label="Anni">
          <NuxtLink v-for="a in anni" :key="a" :to="`/calendario/${a}`" class="chip px-5 py-2 text-base ring-1 ring-inset"
            :class="a === anno ? 'bg-oro-500 text-notte-950 ring-oro-500' : 'text-white/80 ring-white/20 hover:ring-white/60'" :aria-current="a === anno ? 'page' : undefined">{{ a }}</NuxtLink>
        </nav>
      </template>
    </PageHero>

    <FiltroProvince :model-value="prov" :opzioni="filtri" @update:model-value="setProv" />

    <div class="wrap py-10 sm:py-14">
      <p class="sr-only" aria-live="polite">{{ visibili.length }} sfilate</p>
      <section v-for="m in mesi" :key="m.nome" class="grid gap-6 border-t border-notte-900/10 py-8 first-of-type:border-0 first-of-type:pt-0 sm:py-10 lg:grid-cols-[14rem_1fr]">
        <h2 class="flex items-baseline gap-3 self-start font-display text-4xl font-extrabold capitalize sm:text-5xl lg:sticky lg:top-40 lg:block">
          {{ m.nome }}<span class="font-sans text-base font-semibold normal-case text-notte-700/80 lg:mt-2 lg:block">{{ m.items.length }} {{ m.items.length === 1 ? 'sfilata' : 'sfilate' }}</span>
        </h2>
        <ol class="grid gap-4">
          <li v-for="s in m.items" :id="`sfilata-${s.id}`" :key="s.id" class="card group/scheda relative scroll-mt-40 overflow-hidden transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-24px_rgba(12,20,53,.4)]" :class="[s.stato === 'annullata' ? 'opacity-60' : '', evid === s.id ? 'ring-4 ring-oro-500' : '']">
            <div class="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:p-6">
              <div class="flex shrink-0 items-center gap-3 sm:w-28 sm:flex-col sm:items-start sm:gap-0">
                <p class="font-display text-4xl font-extrabold sm:text-5xl leading-none" :class="s.stato === 'rinviata' ? 'text-notte-700/80 line-through decoration-magenta-500 decoration-4' : ''">{{ giorno(s.data) }}</p>
                <p class="text-sm font-semibold capitalize text-notte-700/80 sm:mt-1"><span class="sm:hidden">{{ giornoSett(s.data).slice(0, 3) }}</span><span class="hidden sm:inline">{{ giornoSett(s.data) }}</span></p>
                <div class="ml-auto flex flex-wrap justify-end gap-1.5 sm:hidden"><StatoBadge :stato="s.stato" /><span class="chip !py-0.5 bg-carta-100 text-xs font-bold text-notte-700">{{ s.provincia_nome }}</span></div>
              </div>
              <div class="min-w-0 flex-1">
                <div class="hidden flex-wrap items-center gap-2 sm:flex">
                  <StatoBadge :stato="s.stato" />
                  <span class="chip !py-0.5 bg-carta-100 text-xs font-bold text-notte-700">{{ s.provincia_nome }}</span>
                </div>
                <h3 class="text-2xl font-extrabold sm:mt-3"><NuxtLink :to="`/sfilate/${anno}/${s.comune_slug}`" class="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-oro-500 after:rounded-[inherit]">{{ s.comune }}</NuxtLink></h3>
                <p v-if="s.orario" class="text-notte-700/80">Partenza ore {{ s.orario }}</p>
                <p class="mt-2 inline-flex items-center gap-1 text-sm font-bold text-magenta-600">{{ s.video ? 'Guarda il video' : 'Locandina, percorso e info' }} <span aria-hidden="true" class="transition-transform group-hover/scheda:translate-x-1">→</span></p>
                <p v-if="s.stato === 'rinviata' && s.nuova_data" class="mt-3 rounded-2xl bg-oro-100 px-4 py-3 font-semibold text-[#6b4f00]">
                  Nuova data: {{ dataLunga(s.nuova_data) }}<span v-if="s.note" class="font-normal"> — {{ s.note }}</span>
                </p>
                <div v-if="s.gruppi.length" class="mt-4">
                  <p class="text-xs font-bold uppercase tracking-widest text-notte-700/80">Gruppi</p>
                  <div class="mt-2 flex flex-wrap gap-2">
                    <NuxtLink v-for="g in s.gruppi" :key="g.slug" :to="`/gruppi/${g.slug}`" class="chip relative z-10 bg-notte-100/70 !px-2.5 py-1.5 text-[13px] text-notte-800 hover:bg-notte-900 hover:text-white sm:!px-3 sm:text-sm">{{ g.nome }}</NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ol>
      </section>
      <p v-if="!visibili.length" class="py-20 text-center text-lg text-notte-700/80">Nessuna sfilata in questa provincia per il {{ anno }}.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ anno: number }>()
const route = useRoute(), router = useRouter()
const [{ data: sfilate }, { data: anni }, { data: province }] = await Promise.all([
  useFetch(`/api/sfilate/${props.anno}`), useFetch('/api/anni'), useFetch('/api/province'),
])
if (!sfilate.value?.length) throw createError({ statusCode: 404, statusMessage: 'Anno non presente in calendario', fatal: true })

const prov = ref('tutte')
// la provincia può arrivare dall'indirizzo (?provincia=treviso), per esempio dai link della home
const evid = ref<number | null>(null)
onMounted(() => {
  const q = route.query.provincia; if (typeof q === 'string') prov.value = q
  // link da una sfilata della home (#sfilata-ID): scorre fino alla scheda e la evidenzia per qualche secondo
  const m = /^#sfilata-(\d+)$/.exec(route.hash)
  if (m) nextTick(() => setTimeout(() => {
    const el = document.getElementById(`sfilata-${m[1]}`); if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    evid.value = Number(m[1]); setTimeout(() => (evid.value = null), 3500)
  }, 150))
})
const setProv = (p: string) => { prov.value = p; const { provincia: _p, ...q } = route.query; router.replace({ query: p === 'tutte' ? q : { ...q, provincia: p } }) }

const filtri = computed(() => [
  { slug: 'tutte', nome: 'Tutte', n: sfilate.value!.length },
  ...(province.value ?? []).map((p: any) => ({ slug: p.slug, nome: p.nome, n: sfilate.value!.filter((s: any) => s.provincia === p.slug).length })).filter((p) => p.n),
])
const visibili = computed(() => sfilate.value!.filter((s: any) => (prov.value === 'tutte' || s.provincia === prov.value)))
const mesi = computed(() => {
  const out: { nome: string; items: any[] }[] = []
  for (const s of visibili.value) {
    const n = meseNome(s.data)
    let g = out.find((x) => x.nome === n); if (!g) out.push((g = { nome: n, items: [] }))
    g.items.push(s)
  }
  return out
})
const svolte = computed(() => sfilate.value!.every((s: any) => s.stato === 'svolta'))
const intro = computed(() => svolte.value
  ? `Archivio delle ${sfilate.value!.length} sfilate del ${props.anno}. Clicca su un gruppo per vedere foto e video di quell'edizione.`
  : `${sfilate.value!.length} sfilate tra Veneto e Friuli. Rinvii e cambi di data vengono aggiornati qui durante la stagione.`)

useSeoMeta({
  title: `Calendario sfilate di carnevale ${props.anno}`,
  description: `Date, orari e gruppi delle sfilate di carnevale ${props.anno} in Veneto e Friuli: Venezia, Treviso, Padova, Rovigo, Vicenza, Udine e Pordenone.`,
})
</script>
