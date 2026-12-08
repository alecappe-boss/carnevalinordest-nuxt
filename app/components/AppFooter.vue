<template>
  <footer class="relative overflow-hidden bg-notte-950 text-white">
    <div class="nastro h-1.5" />
    <div class="wrap grid gap-x-10 gap-y-12 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.5fr] lg:gap-x-14">
      <!-- marchio -->
      <div class="sm:col-span-2 lg:col-span-1">
        <NuxtLink to="/" class="inline-flex items-center gap-3" aria-label="Carnevali Nordest, home">
          <LogoMark class="h-14 w-14" />
          <span class="font-display text-2xl font-extrabold leading-none">Carnevali<br><span class="text-oro-500">Nordest</span></span>
        </NuxtLink>
        <p class="mt-5 max-w-xs leading-relaxed text-white/70">Le sfilate di carnevale del Veneto e del Friuli raccontate da chi le segue dal vivo, con foto e video di ogni gruppo.</p>
        <p class="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-white/65">Veneto · Friuli-Venezia Giulia</p>
      </div>

      <!-- sito -->
      <nav aria-label="Sezioni del sito">
        <h2 class="footer-titolo">Esplora</h2>
        <ul class="mt-5 space-y-3">
          <li v-for="l in esplora" :key="l.to"><NuxtLink :to="l.to" class="footer-link">{{ l.label }}</NuxtLink></li>
        </ul>
      </nav>

      <!-- contatti -->
      <div class="lg:col-span-1">
        <h2 class="footer-titolo">Contatti</h2>
        <ul class="mt-5 space-y-4">
          <li v-for="c in contatti" :key="c.titolo">
            <component :is="c.to ? NuxtLink : 'a'" v-bind="c.to ? { to: c.to } : { href: c.href, target: '_blank', rel: 'noopener' }" class="group flex items-center gap-4">
              <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition group-hover:bg-oro-500 group-hover:text-notte-950">
                <svg viewBox="0 0 24 24" class="h-5 w-5" :fill="c.contorno ? 'none' : 'currentColor'" :stroke="c.contorno ? 'currentColor' : 'none'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="c.icon" /></svg>
              </span>
              <span class="min-w-0">
                <span class="block text-xs font-semibold uppercase tracking-wider text-white/65">{{ c.titolo }}</span>
                <span class="block truncate font-semibold text-white transition group-hover:text-oro-400">{{ c.valore }}</span>
              </span>
            </component>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="wrap py-6 text-sm text-white/65">
        <p>© {{ new Date().getFullYear() }} Carnevali Nordest · <NuxtLink to="/privacy-policy" class="hover:text-white">Privacy</NuxtLink></p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components'
const { social } = useSocial()
const esplora = [
  { to: '/calendario', label: 'Calendario sfilate' }, { to: '/gruppi', label: 'Gruppi e carri' },
  { to: '/news', label: 'Notizie' }, { to: '/video', label: 'Video' }, { to: '/chi-sono', label: 'Chi sono' },
]
const contatti = computed(() => [
  { titolo: 'Instagram', valore: '@carnevali_nordest', href: social[0]?.href, icon: social[0]?.icon },
  { titolo: 'YouTube', valore: '@Carnevali-Nordest', href: social[1]?.href, icon: social[1]?.icon },
  { titolo: 'Facebook', valore: 'Carnevali Nordest', href: social[2]?.href, icon: social[2]?.icon },
])
</script>

<style scoped>
.footer-titolo { @apply text-xs font-bold uppercase tracking-[0.18em] text-oro-500; }
.footer-link { @apply inline-flex items-center text-white/75 transition hover:text-white; }
</style>
