<template>
  <Teleport to="body">
    <Transition enter-from-class="opacity-0" leave-to-class="opacity-0" enter-active-class="transition duration-200" leave-active-class="transition duration-150">
      <div v-if="index !== null && items[index]" class="fixed inset-0 z-[90] flex flex-col bg-notte-950/95 backdrop-blur-md" role="dialog" aria-modal="true" :aria-label="items[index].titolo" @click.self="close">
        <div class="flex items-center justify-between gap-4 p-4 text-white sm:p-6">
          <p class="truncate text-sm font-semibold text-white/80">{{ items[index].titolo }} <span class="text-white/65">· {{ index + 1 }}/{{ items.length }}</span></p>
          <button ref="closeBtn" class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Chiudi" @click="close">
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <div class="relative flex flex-1 flex-col items-center justify-center gap-6 px-4 pb-8 sm:px-20" @click.self="close" @touchstart.passive="t0 = $event.touches[0]?.clientX ?? null" @touchend="swipe($event)">
          <!-- video di YouTube: lettore incorporato (youtube-nocookie); altrimenti la miniatura -->
          <div v-if="items[index].yt" class="aspect-video w-full max-w-4xl overflow-hidden rounded-3xl bg-black shadow-2xl">
            <iframe :key="items[index].yt" :src="`https://www.youtube-nocookie.com/embed/${items[index].yt}?autoplay=1&rel=0`" :title="items[index].titolo" class="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen />
          </div>
          <div v-else class="aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-3xl shadow-2xl"><MediaThumb :item="items[index]" /></div>
          <button v-for="d in [-1, 1]" :key="d" class="hidden h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-oro-500 hover:text-notte-950 sm:absolute sm:top-1/2 sm:grid sm:-translate-y-1/2" :class="d < 0 ? 'sm:left-6' : 'sm:right-6'" :aria-label="d < 0 ? 'Precedente' : 'Successiva'" @click="go(d)">
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path :d="d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'" /></svg>
          </button>
          <!-- su telefono: frecce sotto la foto (e scorrimento col dito) -->
          <div class="flex items-center gap-6 sm:hidden">
            <button v-for="d in [-1, 1]" :key="d" class="grid h-14 w-14 place-items-center rounded-full bg-white/10 text-white active:bg-oro-500 active:text-notte-950" :aria-label="d < 0 ? 'Precedente' : 'Successiva'" @click="go(d)">
              <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path :d="d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'" /></svg>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
<script setup lang="ts">
const props = defineProps<{ items: any[] }>()
const index = defineModel<number | null>({ default: null })
const closeBtn = ref<HTMLButtonElement>()
const close = () => (index.value = null)
const t0 = ref<number | null>(null)
const swipe = (e: TouchEvent) => {
  const x = e.changedTouches[0]?.clientX
  if (t0.value !== null && x !== undefined && Math.abs(x - t0.value) > 50) go(x < t0.value ? 1 : -1)
  t0.value = null
}
const go = (d: number) => { if (index.value !== null) index.value = (index.value + d + props.items.length) % props.items.length }
const key = (e: KeyboardEvent) => { if (index.value === null) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }
watch(index, (v, old) => {
  document.documentElement.style.overflow = v === null ? '' : 'hidden'
  if (v !== null && old === null) nextTick(() => closeBtn.value?.focus())
})
onMounted(() => addEventListener('keydown', key))
onBeforeUnmount(() => { removeEventListener('keydown', key); document.documentElement.style.overflow = '' })
</script>
