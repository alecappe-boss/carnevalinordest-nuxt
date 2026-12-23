<template>
  <div v-if="g">
    <section class="relative overflow-hidden bg-notte-950 text-white">
      <div class="absolute inset-0 opacity-50" :class="g.foto && fotoLogo.has(g.foto) ? 'xl:hidden' : ''"><MediaThumb :item="{ tipo: 'foto', titolo: g.nome, url: g.foto, tonalita: hueOf(g.slug), senzaEtichetta: true, posizione: posizioneHero(g.foto) }" /></div>
      <img v-if="g.foto && fotoLogo.has(g.foto)" :src="g.foto" :alt="g.nome" class="absolute right-[max(2rem,calc(50%-34rem))] top-1/2 z-[1] hidden aspect-[3/2] h-[62%] max-h-[22rem] -translate-y-1/2 rounded-3xl object-cover shadow-2xl ring-1 ring-white/20 xl:block">
      <div class="absolute inset-0 bg-gradient-to-r from-notte-950 via-notte-950/85 to-notte-950/30" />
      <ConfettiSky :density="25" class="opacity-50" />
      <div class="wrap relative z-[2] pb-24 pt-8 sm:pb-28 sm:pt-16">
        <div><NuxtLink to="/gruppi" class="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white">
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg> Tutti i gruppi
        </NuxtLink></div>
        <p class="kicker mt-8 flex text-oro-500 sm:mt-10">{{ g.comune ? `${g.comune} · provincia di ${g.provincia_nome}` : 'Gruppo di carnevale' }}</p>
        <h1 class="mt-4 max-w-4xl text-5xl font-extrabold leading-[0.95] sm:text-7xl" :class="g.foto && fotoLogo.has(g.foto) ? 'xl:max-w-[calc(100%-26rem)]' : ''">{{ g.nome }}</h1>
        <a v-if="g.instagram" :href="`https://www.instagram.com/${g.instagram}/`" target="_blank" rel="noopener" class="btn-oro mt-8 inline-flex">Seguili su Instagram: @{{ g.instagram }}</a>
        <a v-else-if="g.facebook" :href="g.facebook" target="_blank" rel="noopener" class="btn-oro mt-8 inline-flex"><svg viewBox="0 0 24 24" class="mr-2 h-5 w-5 fill-current" aria-hidden="true"><path :d="fbIcon" /></svg>Seguili su Facebook</a>
        <a v-else-if="g.sito" :href="g.sito" target="_blank" rel="noopener" class="btn-oro mt-8 inline-flex">Visita il sito del carnevale</a>
        <dl v-if="fatti.length" class="mt-8 grid max-w-2xl grid-cols-3 gap-2 sm:mt-10 sm:gap-3">
          <div v-for="f in fatti" :key="f.l" class="rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/10 backdrop-blur">
            <dt class="truncate text-[11px] font-bold uppercase tracking-widest text-white/65 sm:text-xs">{{ f.l }}</dt>
            <dd class="mt-1 font-display text-3xl font-extrabold">{{ f.v }}</dd>
          </div>
        </dl>
      </div>
      <RibbonsBand class="absolute inset-x-0 bottom-0 h-12 sm:h-16" />
    </section>

    <!-- 1. LA STORIA -->
    <section class="wrap py-10 sm:py-16">
      <div v-reveal class="max-w-3xl">
        <p class="kicker text-magenta-600">La storia</p>
        <template v-if="g.storia">
          <!-- formato in docs/linee-guida-storie.md: "## " titolo, righe "- ANNO | testo" cronologia, il resto paragrafi -->
          <template v-for="(b, i) in blocchi" :key="i">
            <h3 v-if="b.t === 'h'" class="mt-12 font-display text-2xl font-extrabold leading-tight sm:text-3xl">{{ b.testo }}</h3>
            <ol v-else-if="b.t === 'ul'" class="mt-6 divide-y divide-notte-900/10 border-y border-notte-900/10">
              <li v-for="(it, k) in b.voci" :key="k" class="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <span class="font-display text-xl font-extrabold text-magenta-600">{{ it.anno }}</span>
                <span class="text-lg leading-relaxed text-notte-800">{{ it.testo }}</span>
              </li>
            </ol>
            <p v-else-if="b.t === 'lead'" class="mt-4 font-display text-xl font-semibold leading-snug sm:text-2xl">{{ b.testo }}</p>
            <p v-else class="mt-5 text-lg leading-relaxed text-notte-800">{{ b.testo }}</p>
          </template>
        </template>
        <p v-else class="mt-4 text-lg text-notte-700/80">La storia di questo gruppo è in arrivo. Fai parte del gruppo e conosci com'è nato? <NuxtLink to="/contatti" class="font-semibold text-notte-900 underline decoration-oro-500 decoration-2 underline-offset-4">Raccontamelo</NuxtLink>.</p>
      </div>
    </section>

    <!-- 2. UNA CARD PER OGNI ANNO: al clic si apre la galleria -->
    <section v-if="g.anni.length" class="border-t border-notte-900/10 bg-carta-100 py-10 sm:py-16">
      <div class="wrap">
        <div v-reveal>
          <p class="kicker text-viola-600">Le stagioni</p>
          <h2 class="mt-3 text-4xl font-extrabold sm:text-5xl">Foto e video, anno per anno</h2>
        </div>
        <ul class="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          <li v-for="(a, i) in g.anni" :key="a.anno" v-reveal="(i % 3) * 70">
            <button class="group relative block aspect-[16/9] w-full overflow-hidden rounded-3xl text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl" :aria-label="`Apri la galleria del ${a.anno}`" @click="annoAperto = a.anno">
              <div class="absolute inset-0 transition-transform duration-700 group-hover:scale-105"><MediaThumb :item="a.media[0] ?? { tipo: 'foto', titolo: String(a.anno), url: null, tonalita: hueOf(g.slug + a.anno), senzaEtichetta: true }" /></div>
              <div class="absolute inset-0 bg-notte-950/45 transition group-hover:bg-notte-950/30" />
              <div class="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                <p class="font-display text-7xl font-extrabold leading-none drop-shadow-lg sm:text-8xl">{{ a.anno }}</p>
                <p class="mt-3 text-sm font-semibold text-white/90">{{ a.media.length ? `${conta(a.media, 'foto')} foto · ${conta(a.media, 'video')} video` : 'In arrivo' }}</p>
              </div>
            </button>
          </li>
        </ul>
      </div>
    </section>

    <!-- GALLERIA DELL'ANNO -->
    <Teleport to="body">
      <Transition enter-from-class="opacity-0" leave-to-class="opacity-0" enter-active-class="transition duration-200" leave-active-class="transition duration-150">
        <div v-if="annoCorrente" class="fixed inset-0 z-[80] overflow-y-auto bg-carta-50" role="dialog" aria-modal="true" :aria-label="`Galleria ${annoCorrente.anno}`">
          <div class="sticky top-0 z-10 border-b border-notte-900/10 bg-carta-50/90 backdrop-blur-xl">
            <div class="wrap flex items-center justify-between gap-4 py-3">
              <p class="truncate font-display text-xl font-extrabold sm:text-2xl">{{ g.nome }} <span class="text-magenta-500">{{ annoCorrente.anno }}</span></p>
              <button ref="chiudiGalleria" class="btn-scuro !px-4 !py-2" @click="annoAperto = null">Chiudi
                <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
          </div>
          <div class="wrap py-8 sm:py-12">
            <div v-if="annoCorrente.sfilate.length" class="flex flex-wrap gap-2">
              <NuxtLink v-for="s in annoCorrente.sfilate" :key="s.id" :to="`/sfilate/${s.anno}/${s.comune_slug}`" class="chip bg-white px-4 py-2 ring-1 ring-notte-900/10 hover:ring-notte-900/40">
                <span class="font-bold">{{ s.comune }}</span><span class="text-notte-700/80">{{ dataBreve(s.data).replace(` ${annoCorrente.anno}`, '') }}</span>
              </NuxtLink>
            </div>
            <div v-if="annoCorrente.media.length" class="mt-6 flex gap-2" role="group" aria-label="Filtra">
              <button v-for="t in tipi" :key="t.v" class="chip px-4 py-2 ring-1 ring-inset" :aria-pressed="tipo === t.v"
                :class="tipo === t.v ? 'bg-notte-900 text-white ring-notte-900' : 'bg-white text-notte-800 ring-notte-900/10 hover:ring-notte-900/30'" @click="tipo = t.v">{{ t.l }} <span class="text-xs opacity-60">{{ t.n }}</span></button>
            </div>
            <ul v-if="visibili.length" class="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              <li v-for="(m, i) in visibili" :key="m.id">
                <button class="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl" :aria-label="`Apri: ${m.titolo}`" @click="aperto = i">
                  <div class="h-full w-full transition-transform duration-700 group-hover:scale-105"><MediaThumb :item="m" /></div>
                </button>
              </li>
            </ul>
            <p v-else class="mt-8 rounded-3xl bg-carta-100 p-8 text-notte-700/80">Foto e video di questa stagione in arrivo.</p>
          </div>
        </div>
      </Transition>
    </Teleport>

    <MediaLightbox v-model="aperto" :items="visibili" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const fbIcon = useSocial().social.find(s => s.label === 'Facebook')?.icon
const { data: g } = await useFetch(`/api/gruppi/${route.params.slug}`)
if (!g.value) throw createError({ statusCode: 404, statusMessage: 'Gruppo non trovato', fatal: true })
const tutti = computed(() => g.value!.anni.flatMap((a: any) => a.media))
const annoAperto = ref<number | null>(null)
const annoCorrente = computed(() => g.value!.anni.find((a: any) => a.anno === annoAperto.value))
const tipo = ref<'tutti' | 'foto' | 'video'>('tutti')
const aperto = ref<number | null>(null)
const visibili = computed(() => (annoCorrente.value?.media ?? []).filter((m: any) => tipo.value === 'tutti' || m.tipo === tipo.value))
const tipi = computed(() => (['tutti', 'foto', 'video'] as const).map((v) => ({ v, l: { tutti: 'Tutti', foto: 'Foto', video: 'Video' }[v], n: v === 'tutti' ? annoCorrente.value?.media.length ?? 0 : conta(annoCorrente.value?.media ?? [], v) })))
// la galleria blocca lo scorrimento della pagina; Esc la chiude (se non c'è l'ingrandimento aperto)
watch(annoAperto, (v) => { tipo.value = 'tutti'; aperto.value = null; document.documentElement.style.overflow = v === null ? '' : 'hidden' })
watch(aperto, (v) => { if (v === null && annoAperto.value !== null) document.documentElement.style.overflow = 'hidden' })
const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && annoAperto.value !== null && aperto.value === null) annoAperto.value = null }
onMounted(() => addEventListener('keydown', esc, true))
onBeforeUnmount(() => { removeEventListener('keydown', esc, true); document.documentElement.style.overflow = '' })
const conta = (ms: any[], t: string) => ms.filter((m) => m.tipo === t).length
const fatti = computed(() => [
  { l: 'Dal', v: g.value!.fondazione },
  { l: 'Stagioni', v: g.value!.anni.length },
  { l: 'Contenuti', v: tutti.value.length },
].filter((f) => f.v))
useSeoMeta({
  title: g.value!.comune ? `${g.value!.nome} · ${g.value!.comune}` : g.value!.nome,
  description: g.value!.comune ? `${g.value!.nome} (${g.value!.comune}, ${g.value!.provincia_nome}): gruppo di carnevale, storia e foto e video di ogni stagione.` : `${g.value!.nome}: gruppo di carnevale del Veneto e del Friuli, con storia e foto e video di ogni stagione.`,
})
// storia → blocchi: titolo ("## "), cronologia (righe "- ANNO | testo"), apertura (primo paragrafo) e paragrafi
const blocchi = computed(() => {
  const out: any[] = []
  for (const raw of (g.value?.storia ?? '').split(/\n\s*\n/)) {
    const x = raw.trim()
    if (!x) continue
    if (x.startsWith('## ')) out.push({ t: 'h', testo: x.slice(3).trim() })
    else if (x.split('\n').every((r: string) => r.trim().startsWith('- '))) {
      out.push({ t: 'ul', voci: x.split('\n').map((r: string) => { const [a, ...resto] = r.trim().slice(2).split(' | '); return { anno: a, testo: resto.join(' | ') } }) })
    } else out.push({ t: out.length ? 'p' : 'lead', testo: x })
  }
  return out
})
</script>
