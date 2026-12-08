<template>
  <span class="chip !py-0.5 text-xs uppercase tracking-wider" :class="cls"><span class="h-1.5 w-1.5 rounded-full bg-current" />{{ stato }}</span>
</template>
<script setup lang="ts">
const props = defineProps<{ stato: string }>()
const cls = computed(() => ({
  'in programma': 'bg-notte-100 text-notte-700',
  confermata: 'bg-menta-100 text-[#0b7a5c]',
  rinviata: 'bg-oro-100 text-[#8a6500]',
  annullata: 'bg-magenta-100 text-magenta-700',
  svolta: 'bg-carta-200 text-notte-700/80',
}[props.stato] ?? 'bg-notte-100'))
</script>
