<template>
  <header class="sticky top-0 z-50 transition-colors duration-300" :class="solid && !open ? 'bg-notte-950/90 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,.06)]' : 'bg-notte-950'">
    <div class="nastro h-1 w-full" />
    <div class="wrap flex h-[4.25rem] items-center justify-between gap-6 text-white">
      <NuxtLink to="/" class="group flex items-center gap-3" aria-label="Carnevali Nordest, home">
        <LogoMark class="h-10 w-10 transition-transform duration-500 group-hover:rotate-[-12deg]" />
        <span class="font-display text-lg font-extrabold leading-none tracking-tight">Carnevali<br><span class="text-oro-500">Nordest</span></span>
      </NuxtLink>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Principale">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="relative rounded-full px-4 py-2 text-[0.95rem] font-semibold text-white/80 transition hover:text-white [&.router-link-active]:bg-white/10 [&.router-link-active]:text-white" :class="{ '!bg-white/10 !text-white': route.path === l.to || route.path.startsWith(l.to + '/') }">{{ l.label }}</NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <NuxtLink to="/contatti" class="btn-oro hidden !px-5 !py-2.5 text-sm sm:inline-flex">Contatti</NuxtLink>
        <button class="grid h-11 w-11 place-items-center rounded-full bg-white/10 lg:hidden" :aria-expanded="open" aria-controls="menu-mobile" @click="open = !open">
          <span class="sr-only">{{ open ? 'Chiudi menu' : 'Apri menu' }}</span>
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <path v-if="!open" d="M4 7h16M4 12h16M4 17h10" /><path v-else d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <Transition enter-from-class="opacity-0" leave-to-class="opacity-0" enter-active-class="transition duration-300" leave-active-class="transition duration-200">
      <nav v-if="open" id="menu-mobile" class="menu-mobile fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto overflow-x-hidden border-t border-white/10 bg-notte-950 lg:hidden" aria-label="Menu mobile">
        <ConfettiSky :density="25" class="opacity-40" />
        <div class="wrap relative flex min-h-full flex-col pb-8 pt-6">
          <ol class="grid">
            <li v-for="(l, i) in links" :key="l.to" class="voce border-b border-white/10" :style="{ '--i': i }">
              <NuxtLink :to="l.to" class="group flex items-baseline gap-4 py-4 font-display text-4xl font-extrabold text-white [&.router-link-active]:text-oro-400">
                <span class="w-6 font-sans text-sm font-bold text-white/30">0{{ i + 1 }}</span>{{ l.label }}
              </NuxtLink>
            </li>
          </ol>
          <div class="voce mt-auto pt-10" :style="{ '--i': links.length }">
            <NuxtLink to="/contatti" class="btn-oro w-full justify-center py-4 text-lg">Contatti</NuxtLink>
            <div class="mt-4 grid grid-cols-3 gap-2">
              <a v-for="s in social" :key="s.label" :href="s.href" target="_blank" rel="noopener" class="btn-linea flex-col justify-center !gap-1 !px-2 !py-3 text-sm">
                <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true"><path :d="s.icon" /></svg>{{ s.label }}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const links = [
  { to: '/calendario', label: 'Calendario' },
  { to: '/gruppi', label: 'Gruppi' },
  { to: '/news', label: 'Notizie' },
  { to: '/video', label: 'Video' },
  { to: '/chi-sono', label: 'Chi sono' },
]
const { social } = useSocial()
const open = ref(false)
const solid = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (open.value = false))
// con il menu aperto la pagina sotto non scorre; Esc lo chiude
watch(open, (v) => { if (import.meta.client) document.documentElement.style.overflow = v ? 'hidden' : '' })
const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = false }
onMounted(() => addEventListener('keydown', esc))
onBeforeUnmount(() => { removeEventListener('keydown', esc); document.documentElement.style.overflow = '' })
onMounted(() => {
  const f = () => (solid.value = scrollY > 20)
  f(); addEventListener('scroll', f, { passive: true })
  onBeforeUnmount(() => removeEventListener('scroll', f))
})
</script>

<style scoped>
.menu-mobile .voce { animation: voce .55s cubic-bezier(.2, .7, .2, 1) both; animation-delay: calc(var(--i) * 45ms + 60ms); }
@keyframes voce { from { opacity: 0; transform: translateX(-24px); } to { opacity: 1; transform: none; } }
</style>
