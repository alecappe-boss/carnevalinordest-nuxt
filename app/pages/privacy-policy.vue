<template>
  <div>
    <PageHero kicker="Informazioni legali" title="Privacy" />
    <section class="wrap max-w-3xl space-y-5 py-10 sm:py-16 text-lg leading-relaxed text-notte-800/90">
      <p class="rounded-2xl bg-oro-100 p-5 font-semibold text-[#6b4f00]">Bozza: testo da completare con titolare, contatti e servizi effettivamente usati prima della pubblicazione.</p>
      <p>Questo sito non usa cookie di profilazione e non raccoglie dati tramite moduli.</p>
      <p>Le foto e i video sono ripresi durante sfilate pubbliche. Chiunque può chiederne la rimozione dalla pagina <NuxtLink to="/contatti" class="font-semibold underline">Contatti</NuxtLink>.</p>
    </section>
  </div>
</template>
<script setup lang="ts">useSeoMeta({ title: 'Privacy', description: 'Informativa privacy del sito Carnevali Nordest.' })</script>
