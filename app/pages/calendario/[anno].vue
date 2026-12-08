<template><CalendarioAnno :key="anno" :anno="anno" /></template>
<script setup lang="ts">
const route = useRoute()
const anno = computed(() => Number(route.params.anno))
if (!Number.isInteger(anno.value)) throw createError({ statusCode: 404, fatal: true })
</script>
