<template>
  <div class="flex min-h-screen flex-col">
    <a href="#contenuto" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-oro-500 focus:px-4 focus:py-2 focus:font-bold">Vai al contenuto</a>
    <AppHeader />
    <main id="contenuto" class="flex-1">
      <NuxtPage />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const site = useSiteConfig()
useHead({ link: [{ rel: 'canonical', href: () => `${site.url}${route.path === '/' ? '' : route.path.replace(/\/$/, '')}` }] })
useHead({ titleTemplate: (t) => (t ? `${t} · Carnevali Nordest` : 'Carnevali Nordest — sfilate e gruppi di Veneto e Friuli') })
</script>
