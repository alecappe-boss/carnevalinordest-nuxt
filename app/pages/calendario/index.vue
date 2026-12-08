<template><CalendarioAnno v-if="anni?.length" :anno="anni[0]" /></template>
<script setup lang="ts">
const { data: anni } = await useFetch('/api/anni')
const site = useSiteConfig()
if (anni.value?.length) useHead({ link: [{ rel: 'canonical', href: `${site.url}/calendario/${anni.value[0]}` }] })
</script>
