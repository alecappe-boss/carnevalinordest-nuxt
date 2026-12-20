<template><span class="chip !py-0.5 text-xs font-bold uppercase tracking-wider" :class="m[c]?.[1] ?? 'bg-notte-100'">{{ m[c]?.[0] ?? c }}</span></template>
<script setup lang="ts">
defineProps<{ c: string }>()
const m: Record<string, [string, string]> = {
  rinvio: ['Rinvio', 'bg-oro-100 text-[#8a6500]'], novita: ['Novità', 'bg-viola-100 text-viola-600'],
  resoconto: ['Resoconto', 'bg-viola-100 text-viola-700'], avviso: ['Avviso', 'bg-magenta-100 text-magenta-700'],
}
</script>
