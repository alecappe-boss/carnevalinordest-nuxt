<!-- Numero che sale quando entra in vista. Nel HTML statico c'è già il valore finale. -->
<template><span ref="el">{{ shown.toLocaleString('it-IT') }}</span></template>
<script setup lang="ts">
const props = defineProps<{ to: number }>()
const el = ref<HTMLElement>()
const shown = ref(props.to)
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || el.value!.getBoundingClientRect().top < innerHeight * 0.85) return
  shown.value = 0
  const io = new IntersectionObserver(([e]) => {
    if (!e?.isIntersecting) return
    io.disconnect()
    const t0 = performance.now(), dur = 1400
    const step = (t: number) => { const k = Math.min(1, (t - t0) / dur); shown.value = Math.round(props.to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(step) }
    requestAnimationFrame(step)
  })
  io.observe(el.value!)
})
</script>
