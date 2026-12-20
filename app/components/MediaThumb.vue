<!-- Miniatura di foto/video. Finché url è vuoto mostra un segnaposto colorato (dati fittizi). -->
<template>
  <div class="relative h-full w-full overflow-hidden" :style="!item.url ? bg : undefined">
    <img v-if="item.url" ref="img" :src="item.url" :alt="item.titolo" loading="lazy" class="h-full w-full object-cover" :style="item.posizione ? { objectPosition: item.posizione } : undefined" @error="ripiega" @load="(e: Event) => { if ((e.target as HTMLImageElement).naturalWidth <= 120) ripiega(e) }" />
    <template v-else>
      <svg viewBox="0 0 64 64" class="absolute left-1/2 top-1/2 h-1/3 w-1/3 -translate-x-1/2 -translate-y-1/2 opacity-25" aria-hidden="true">
        <path d="M6 30c0-8 11-11 26-11s26 3 26 11c0 12-7 20-14 20-5 0-7-5-12-5s-7 5-12 5C13 50 6 42 6 30z" fill="#fff" />
        <ellipse cx="21" cy="32" rx="6.5" ry="4" fill="rgba(0,0,0,.35)" /><ellipse cx="43" cy="32" rx="6.5" ry="4" fill="rgba(0,0,0,.35)" />
      </svg>
      <span v-if="!item.senzaEtichetta" class="absolute left-2 top-2 rounded-full bg-black/25 px-1.5 py-px text-[9px] font-bold sm:left-3 sm:top-3 sm:px-2 sm:py-0.5 sm:text-[10px] uppercase tracking-wider text-white/90 backdrop-blur">Esempio</span>
    </template>
    <div v-if="item.tipo === 'video'" class="absolute inset-0 grid place-items-center">
      <span class="grid h-10 w-10 place-items-center rounded-full bg-white/90 sm:h-14 sm:w-14 text-notte-950 shadow-xl transition-transform duration-300 group-hover:scale-110">
        <svg viewBox="0 0 24 24" class="ml-0.5 h-5 w-5 sm:ml-1 sm:h-6 sm:w-6" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
      </span>
    </div>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{ item: { tipo: string; titolo: string; url?: string | null; tonalita: number; senzaEtichetta?: boolean; posizione?: string } }>()
// YouTube, se manca la miniatura grande, risponde con un'immagine grigia di 120 px (senza errore): in entrambi i casi si ripiega su quella normale
const ripiega = (e: Event) => { const i = e.target as HTMLImageElement; if (i.src.includes('maxresdefault')) i.src = i.src.replace('maxresdefault', 'hqdefault') }
const img = ref<HTMLImageElement | null>(null)
// le immagini della pagina già caricata dal server non emettono più 'load'
onMounted(() => { const i = img.value; if (i?.complete && i.naturalWidth <= 120 && i.naturalWidth > 0) ripiega({ target: i } as unknown as Event) })
const bg = computed(() => {
  const h = props.item.tonalita
  return { background: `radial-gradient(120% 90% at 20% 10%, hsl(${(h + 40) % 360} 85% 62%), transparent 60%), linear-gradient(135deg, hsl(${h} 70% 48%), hsl(${(h + 300) % 360} 65% 30%))` }
})
</script>
