<template>
  <div>
    <!-- HERO -->
    <section class="relative isolate overflow-hidden bg-notte-950 text-white">
      <ConfettiSky :density="90" />
      <div class="absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-viola-600/35 blur-3xl" />
      <div class="absolute -bottom-32 -left-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-viola-600/30 blur-3xl" />
      <div class="absolute right-[18%] top-[30%] -z-10 h-64 w-64 rounded-full bg-magenta-500/20 blur-3xl" />

      <div class="wrap relative grid items-center gap-12 pb-36 pt-16 sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:pb-44">
        <div>
          <p class="kicker hero-in text-oro-500" style="--d: 0ms">Veneto · Friuli-Venezia Giulia</p>
          <h1 class="mt-5 text-[3.2rem] font-extrabold leading-[0.9] sm:text-7xl xl:text-[6.2rem]">
            <span class="hero-in block" style="--d: 80ms">Il carnevale</span>
            <span class="hero-in block" style="--d: 180ms">del <span class="relative inline-block text-oro-500">Nordest<svg class="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path class="tratto" d="M3 12 C 80 2, 200 2, 297 9" fill="none" stroke="#eb2484" stroke-width="6" stroke-linecap="round" /></svg></span>,</span>
            <span class="hero-in block text-white/90" style="--d: 280ms">sfilata dopo sfilata.</span>
          </h1>
          <p class="hero-in mt-8 max-w-xl text-lg text-white/75 sm:text-xl" style="--d: 380ms">
            Il calendario delle sfilate, i gruppi che le animano e le foto e i video di ogni edizione, raccolti in prima fila.
          </p>
          <div class="hero-in mt-10 flex flex-wrap gap-3" style="--d: 480ms">
            <NuxtLink :to="`/calendario/${annoCorrente}`" class="btn-oro">Calendario {{ annoCorrente }}
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </NuxtLink>
            <NuxtLink to="/gruppi" class="btn-linea">Scopri i gruppi</NuxtLink>
          </div>
        </div>

        <!-- Prossima sfilata -->
        <div v-if="prossima" class="hero-in relative" style="--d: 560ms">
          <div class="absolute -inset-3 -z-10 rotate-2 rounded-[2.2rem] nastro opacity-90" />
          <div class="rounded-[2rem] bg-white p-7 text-notte-950 shadow-2xl sm:p-9">
            <div class="flex items-center justify-between">
              <p class="kicker text-magenta-500">Prossima sfilata</p>
              <StatoBadge v-if="gruppo.length === 1" :stato="prossima.stato" />
            </div>
            <!-- una sola sfilata: paese in grande -->
            <NuxtLink v-if="gruppo.length === 1" :to="linkSfilata(gruppo[0])" class="group/sfilata -mx-3 mt-6 flex items-end gap-5 rounded-2xl p-3 transition hover:bg-carta-100">
              <div class="rounded-2xl bg-notte-900 px-4 py-3 text-center text-white transition group-hover/sfilata:-rotate-3">
                <p class="font-display text-5xl font-extrabold leading-none">{{ giorno(dataEff(prossima)) }}</p>
                <p class="mt-1 text-xs font-bold uppercase tracking-wider text-oro-500">{{ meseNome(dataEff(prossima)).slice(0, 3) }}</p>
              </div>
              <div class="min-w-0">
                <h2 class="flex items-center gap-2 text-2xl font-extrabold leading-tight sm:text-3xl">{{ prossima.comune }}<svg viewBox="0 0 24 24" class="h-5 w-5 shrink-0 text-magenta-500 transition-transform group-hover/sfilata:translate-x-1" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></h2>
                <p class="text-notte-700/80">{{ giornoSett(dataEff(prossima)) }}<template v-if="prossima.orario"> · ore {{ prossima.orario }}</template> · prov. {{ prossima.provincia_nome }}</p>
              </div>
            </NuxtLink>

            <!-- più sfilate alla stessa ora: tutte allo stesso livello, ognuna cliccabile -->
            <div v-else class="mt-6 flex items-start gap-5">
              <div class="shrink-0 rounded-2xl bg-notte-900 px-4 py-3 text-center text-white">
                <p class="font-display text-5xl font-extrabold leading-none">{{ giorno(dataEff(prossima)) }}</p>
                <p class="mt-1 text-xs font-bold uppercase tracking-wider text-oro-500">{{ meseNome(dataEff(prossima)).slice(0, 3) }}</p>
              </div>
              <div class="min-w-0 flex-1">
                <p class="text-notte-700/80">{{ giornoSett(dataEff(prossima)) }}<template v-if="prossima.orario"> · ore {{ prossima.orario }}</template></p>
                <ul class="-mx-3 mt-1">
                  <li v-for="x in primeRighe" :key="x.comune"><SfilataRiga :x="x" :to="linkSfilata(x)" /></li>
                </ul>
              </div>
            </div>
            <details v-if="restoRighe.length" class="group/alt mt-3 rounded-2xl bg-carta-100 px-4 py-3">
              <summary class="flex cursor-pointer list-none items-center justify-between gap-3 font-bold text-notte-900 [&::-webkit-details-marker]:hidden">
                <span>+ {{ restoRighe.length }} {{ restoRighe.length === 1 ? 'altra' : 'altre' }} alla stessa ora</span>
                <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0 transition-transform duration-300 group-open/alt:rotate-180" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </summary>
              <ul class="-mx-3 mt-2 border-t border-notte-900/10 pt-1">
                <li v-for="x in restoRighe" :key="x.comune"><SfilataRiga :x="x" :to="linkSfilata(x)" /></li>
              </ul>
            </details>
            <ClientOnly>
              <div v-if="countdown" class="mt-7 grid grid-cols-4 gap-2 text-center">
                <div v-for="u in countdown" :key="u.l" class="rounded-2xl bg-carta-100 py-3">
                  <p class="font-display text-3xl font-extrabold tabular-nums leading-none">{{ u.v }}</p>
                  <p class="mt-1 text-[11px] font-bold uppercase tracking-wider text-notte-700/80">{{ u.l }}</p>
                </div>
              </div>
            </ClientOnly>
            <NuxtLink :to="`/calendario/${annoCorrente}`" class="mt-7 flex items-center justify-between rounded-2xl bg-notte-950 px-5 py-4 font-bold text-white transition hover:bg-notte-800">
              Tutte le date della stagione
              <svg viewBox="0 0 24 24" class="h-5 w-5 text-oro-500" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Comuni che scorrono -->
      <div class="absolute inset-x-0 bottom-14 overflow-hidden sm:bottom-20" aria-hidden="true">
        <div class="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-2xl font-bold text-white/15 sm:text-3xl">
          <span v-for="(c, i) in [...comuniNomi, ...comuniNomi]" :key="i" class="flex items-center gap-10">{{ c }} <span class="text-oro-500/40">✦</span></span>
        </div>
      </div>
      <RibbonsBand class="absolute inset-x-0 bottom-0 h-14 sm:h-20" />
    </section>

    <!-- PROSSIME SFILATE -->
    <section class="[content-visibility:auto] [contain-intrinsic-size:auto_700px] wrap py-12 sm:py-20">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div v-reveal>
          <p class="kicker text-magenta-500">Stagione {{ annoCorrente }}</p>
          <h2 class="mt-3 text-4xl font-extrabold sm:text-5xl">Le prossime date</h2>
        </div>
        <NuxtLink v-reveal :to="`/calendario/${annoCorrente}`" class="btn-scuro">Calendario completo</NuxtLink>
      </div>
      <ol class="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <li v-for="(s, i) in prossime" :key="s.titolo" v-reveal="(i % 3) * 90" :class="i > 2 ? 'hidden md:block' : ''">
          <NuxtLink :to="linkSfilata(s)" class="card group flex h-full items-center gap-5 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(12,20,53,.35)]">
            <div class="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl text-white transition-colors duration-300" :class="tinte[i % tinte.length]">
              <span class="font-display text-3xl font-extrabold leading-none">{{ giorno(dataEff(s)) }}</span>
              <span class="mt-1 text-[11px] font-bold uppercase tracking-wider opacity-80">{{ meseNome(dataEff(s)).slice(0, 3) }}</span>
            </div>
            <div class="min-w-0 flex-1">
              <p class="truncate font-display text-xl font-bold">{{ s.comune }}</p>
              <p class="text-sm text-notte-700/80">{{ giornoSett(dataEff(s)) }}<template v-if="s.orario"> · ore {{ s.orario }}</template> · {{ s.provincia_nome }}</p>
              <StatoBadge :stato="s.stato" class="mt-2" />
            </div>
          </NuxtLink>
        </li>
      </ol>
    </section>

    <!-- PROVINCE -->
    <section class="[content-visibility:auto] [contain-intrinsic-size:auto_700px] relative overflow-hidden bg-notte-950 py-16 sm:py-24 text-white">
      <div class="absolute inset-0 opacity-[0.07]" style="background-image: radial-gradient(#fff 1px, transparent 1px); background-size: 22px 22px" />
      <div class="wrap relative">
        <div v-reveal class="max-w-2xl">
          <p class="kicker text-oro-500">Dove</p>
          <h2 class="mt-3 text-4xl font-extrabold sm:text-5xl">Sette province, un'unica stagione di festa</h2>
          <p class="mt-4 text-lg text-white/70">Il cuore del racconto è tra Venezia, Treviso e Padova, con incursioni nel Rodigino, nel Vicentino e in Friuli.</p>
        </div>
        <div class="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
          <NuxtLink v-for="(p, i) in stats?.province" :key="p.slug" v-reveal="i * 70" :to="`/calendario/${annoCorrente}?provincia=${p.slug}`"
            class="group relative overflow-hidden rounded-3xl p-5 sm:p-6 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-white/30"
            :class="p.principale ? 'col-span-2 sm:col-span-1 lg:col-span-4 bg-white/[0.07] min-h-[9rem] sm:min-h-[13rem]' : 'col-span-1 lg:col-span-3 bg-white/[0.04] min-h-[8rem] sm:min-h-[10rem]'">
            <span class="absolute right-5 top-5 h-3 w-3 rounded-full" :class="['bg-magenta-500', 'bg-oro-500', 'bg-arancio-500', 'bg-viola-500', 'bg-menta-500', 'bg-oro-400', 'bg-magenta-500', 'bg-arancio-500'][i]" />
            <p class="text-xs font-bold uppercase tracking-widest text-white/65">{{ p.regione === 'Veneto' ? 'Veneto' : 'Friuli' }}</p>
            <p class="mt-2 font-display font-extrabold" :class="p.principale ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'">{{ p.nome }}</p>
            <p class="absolute bottom-5 left-5 right-5 text-sm sm:bottom-6 sm:left-6 text-white/60"><b class="text-white">{{ p.comuni }}</b> {{ p.comuni === 1 ? 'comune' : 'comuni' }} · <b class="text-white">{{ p.sfilate }}</b> sfilate</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- GRUPPI -->
    <section class="[content-visibility:auto] [contain-intrinsic-size:auto_700px] py-24">
      <div class="wrap flex flex-wrap items-end justify-between gap-6">
        <div v-reveal>
          <p class="kicker text-viola-600">Chi sfila</p>
          <h2 class="mt-3 text-4xl font-extrabold sm:text-5xl">I gruppi e i loro carri</h2>
        </div>
        <div class="flex items-center gap-3">
          <button type="button" class="grid h-11 w-11 place-items-center rounded-full bg-notte-900 text-white transition hover:bg-notte-700 disabled:opacity-30" aria-label="Gruppi precedenti" :disabled="!puoIndietro" @click="scorri(-1)">
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" class="grid h-11 w-11 place-items-center rounded-full bg-notte-900 text-white transition hover:bg-notte-700 disabled:opacity-30" aria-label="Gruppi successivi" :disabled="!puoAvanti" @click="scorri(1)">
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
          <NuxtLink v-reveal to="/gruppi" class="btn-scuro">Tutti i gruppi</NuxtLink>
        </div>
      </div>
      <div ref="pista" class="mt-10 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto pb-6 [scrollbar-width:none] active:cursor-grabbing" @scroll.passive="aggiorna" @pointerdown="inizia" @pointermove="trascina" @pointerup="fine" @pointercancel="fine" @click.capture="evitaClic" @dragstart.prevent :style="{ paddingInline: gutter, scrollPaddingInline: gutter }">
        <NuxtLink v-for="g in gruppi?.slice(0, 10)" :key="g.slug" :to="`/gruppi/${g.slug}`" class="group relative w-72 shrink-0 snap-start overflow-hidden rounded-3xl">
          <div class="aspect-[4/5] transition-transform duration-700 group-hover:scale-105"><MediaThumb :item="{ tipo: 'foto', titolo: g.nome, url: g.foto, tonalita: hue(g.slug), senzaEtichetta: true }" /></div>
          <div class="absolute inset-0 bg-gradient-to-t from-notte-950/90 via-notte-950/20 to-transparent" />
          <div class="absolute inset-x-0 bottom-0 p-6 text-white">
            <p class="text-xs font-bold uppercase tracking-widest text-oro-400">{{ g.comune || 'Gruppo di carnevale' }}</p>
            <p class="mt-1 font-display text-2xl font-extrabold leading-tight">{{ g.nome }}</p>
            <p class="mt-2 text-sm text-white/70">{{ g.n_media ? `${g.n_media} tra foto e video` : g.instagram ? `@${g.instagram}` : '' }}</p>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- NOTIZIE -->
    <section class="[content-visibility:auto] [contain-intrinsic-size:auto_700px] bg-carta-100 py-16 sm:py-24">
      <div class="wrap">
        <div class="flex flex-wrap items-end justify-between gap-6">
          <div v-reveal>
            <p class="kicker text-viola-600">Aggiornamenti</p>
            <h2 class="mt-3 text-4xl font-extrabold sm:text-5xl">Ultime notizie</h2>
          </div>
          <NuxtLink v-reveal to="/news" class="btn-scuro">Tutte le notizie</NuxtLink>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-3">
          <NewsCard v-for="(n, i) in news?.slice(0, 3)" :key="n.slug" v-reveal="i * 90" :n="n" />
        </div>
      </div>
    </section>

    <!-- CHI SONO -->
    <section class="[content-visibility:auto] [contain-intrinsic-size:auto_700px] wrap py-10 sm:py-16 sm:py-24">
      <div v-reveal class="relative overflow-hidden rounded-[2.5rem] bg-notte-900 p-8 text-white sm:p-14">
        <ConfettiSky :density="20" class="opacity-50" />
        <div class="relative grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <LogoMark big class="h-32 w-32 shadow-2xl ring-4 ring-oro-400/30 sm:h-44 sm:w-44" />
          <div>
            <p class="kicker text-oro-500">Chi c'è dietro</p>
            <h2 class="mt-3 text-3xl font-extrabold sm:text-5xl">Vado alle sfilate da sempre. Ora le racconto con foto e video.</h2>
            <p class="mt-5 max-w-2xl text-lg text-white/75">Ho 20 anni e la passione per il carnevale. Dal 2025 porto le sfilate del Nordest su Instagram e YouTube: questo sito mette in ordine tutto quel materiale.</p>
            <div class="mt-8 flex flex-wrap gap-3">
              <NuxtLink to="/chi-sono" class="btn-oro">La mia storia</NuxtLink>
              <a v-for="s in social" :key="s.label" :href="s.href" target="_blank" rel="noopener" class="btn-linea">{{ s.label }}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: null as any,
  description: 'Calendario delle sfilate di carnevale in Veneto e Friuli, gruppi carristi, foto e video di ogni anno, notizie e rinvii.',
})
const { social } = useSocial()
const site = useSiteConfig()
useHead({ script: [{ type: 'application/ld+json', innerHTML: () => JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebSite', name: 'Carnevali Nordest', url: site.url, inLanguage: 'it' },
  { '@type': 'Organization', name: 'Carnevali Nordest', url: site.url, logo: `${site.url}/img/logo-480.webp`, sameAs: social.map((x) => x.href) },
] }) }] })
const [{ data: stats }, { data: prossime }, { data: gruppi }, { data: news }, { data: anni }] = await Promise.all([
  useFetch('/api/stats'), useFetch('/api/sfilate/prossime'), useFetch('/api/gruppi'), useFetch('/api/news'), useFetch('/api/anni'),
])
// fila dei gruppi: frecce e trascinamento col mouse
const pista = ref<HTMLElement | null>(null)
const puoIndietro = ref(false)
const puoAvanti = ref(true)
const aggiorna = () => {
  const el = pista.value
  if (!el) return
  puoIndietro.value = el.scrollLeft > 4
  puoAvanti.value = el.scrollLeft < el.scrollWidth - el.clientWidth - 4
}
const scorri = (dir: number) => pista.value?.scrollBy({ left: dir * 308, behavior: 'smooth' })
let giu = false, trascinato = false, x0 = 0, s0 = 0
const inizia = (e: PointerEvent) => {
  if (e.pointerType !== 'mouse' || !pista.value) return
  giu = true; trascinato = false; x0 = e.clientX; s0 = pista.value.scrollLeft
}
const trascina = (e: PointerEvent) => {
  if (!giu || !pista.value) return
  const dx = e.clientX - x0
  if (Math.abs(dx) > 5) { trascinato = true; pista.value.style.scrollSnapType = 'none' }
  if (trascinato) pista.value.scrollLeft = s0 - dx
}
const fine = () => {
  if (!giu) return
  giu = false
  if (pista.value) pista.value.style.scrollSnapType = ''
}
const evitaClic = (e: Event) => { if (trascinato) { e.preventDefault(); e.stopPropagation(); trascinato = false } }
onMounted(() => { aggiorna(); window.addEventListener('resize', aggiorna) })
onBeforeUnmount(() => window.removeEventListener('resize', aggiorna))
const annoCorrente = computed(() => anni.value?.[0])
const dataEff = (s: any) => (s.stato === 'rinviata' && s.nuova_data ? s.nuova_data : s.data)
// la lista è già ordinata per data, ora e paese, senza annullate: la prima è la prossima
const prossima = computed(() => prossime.value?.[0])
// tutte le sfilate che partono alla stessa data e ora della prossima (la prima + `altre`)
const gruppo = computed(() => prossima.value ? [{ id: prossima.value.id, comune: prossima.value.comune, comune_slug: prossima.value.comune_slug, provincia: prossima.value.provincia, provincia_nome: prossima.value.provincia_nome }, ...(prossima.value.altre ?? [])] : [])
const primeRighe = computed(() => gruppo.value.slice(0, 3))
const restoRighe = computed(() => gruppo.value.slice(3))
const linkSfilata = (x: { comune_slug: string }) => `/sfilate/${annoCorrente.value}/${x.comune_slug}`
const tinte = ['bg-magenta-500', 'bg-arancio-500', 'bg-viola-500', 'bg-notte-800', 'bg-menta-500', 'bg-oro-600']
const hue = hueOf
const gutter = 'max(1.25rem, calc((100vw - 80rem) / 2 + 2rem))'
const comuniNomi = ['Jesolo', 'Caorle', 'San Donà di Piave', 'Paese', 'Vazzola', 'Motta di Livenza', 'Piove di Sacco', 'Cittadella', 'Spinea', 'Marcon', 'Rosolina Mare', 'Lignano', 'Prata di Pordenone', 'Pojana Maggiore']

const now = ref(Date.now())
onMounted(() => { const t = setInterval(() => (now.value = Date.now()), 1000); onBeforeUnmount(() => clearInterval(t)) })
const countdown = computed(() => {
  if (!prossima.value) return null
  const [h, m] = (prossima.value.orario || '14:00').split(':').map(Number)
  const target = new Date(`${dataEff(prossima.value)}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`).getTime()
  let s = Math.max(0, Math.floor((target - now.value) / 1000))
  const g = Math.floor(s / 86400); s -= g * 86400
  const o = Math.floor(s / 3600); s -= o * 3600
  const mi = Math.floor(s / 60)
  return [{ v: g, l: 'giorni' }, { v: o, l: 'ore' }, { v: mi, l: 'minuti' }, { v: s % 60, l: 'secondi' }]
})
</script>

<style scoped>
.hero-in { animation: heroIn 1s cubic-bezier(.2, .7, .2, 1) both; animation-delay: var(--d); }
@keyframes heroIn { from { opacity: 0; transform: translateY(32px); filter: blur(6px); } to { opacity: 1; transform: none; filter: none; } }
.tratto { stroke-dasharray: 320; stroke-dashoffset: 320; animation: tratto 1.1s .9s cubic-bezier(.6, 0, .2, 1) forwards; }
@keyframes tratto { to { stroke-dashoffset: 0; } }
</style>
