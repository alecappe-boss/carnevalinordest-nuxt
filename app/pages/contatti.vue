<template>
  <div>
    <PageHero kicker="Contatti" title="Scrivimi">Segnalazioni di nuove sfilate, rinvii, storie dei gruppi o richieste di rimozione di una foto.</PageHero>
    <section class="wrap grid gap-5 py-10 sm:py-16 md:grid-cols-2 lg:grid-cols-4">
      <a v-for="(c, i) in canali" :key="c.t" v-reveal="i * 80" :href="c.href" target="_blank" rel="noopener" class="card group p-8 transition duration-300 hover:-translate-y-1">
        <span class="grid h-14 w-14 place-items-center rounded-2xl text-white" :class="c.bg"><svg viewBox="0 0 24 24" class="h-6 w-6" fill="currentColor"><path :d="c.icon" /></svg></span>
        <h2 class="mt-6 text-2xl font-extrabold">{{ c.t }}</h2>
        <p class="mt-2 text-notte-700/80">{{ c.d }}</p>
      </a>
      <div v-reveal="240" class="card p-8 ring-2 ring-oro-500">
        <span class="grid h-14 w-14 place-items-center rounded-2xl bg-oro-500 text-2xl">📷</span>
        <h2 class="mt-6 text-2xl font-extrabold">Rimuovere una foto</h2>
        <p class="mt-2 text-notte-700/80">Scrivimi in privato su Instagram con il link della foto o del video: lo tolgo il prima possibile.</p>
      </div>
    </section>
  </div>
</template>
<script setup lang="ts">
useSeoMeta({ title: 'Contatti', description: 'Segnala una sfilata, un rinvio o la storia di un gruppo, o chiedi la rimozione di una foto.' })
const { social } = useSocial()
const canali = social.map((s, i) => ({ t: s.label, href: s.href, icon: s.icon, bg: ['bg-magenta-500', 'bg-viola-500', 'bg-menta-500'][i], d: ['Il modo più veloce: un messaggio privato a @carnevali_nordest.', 'Commenta i video o iscriviti al canale.', 'Segui la pagina per sapere di nuove date e rinvii.'][i] }))
</script>
