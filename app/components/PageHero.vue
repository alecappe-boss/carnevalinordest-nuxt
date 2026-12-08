<template>
  <section class="relative overflow-hidden bg-notte-950 text-white">
    <ConfettiSky :density="28" class="opacity-60" />
    <div class="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-viola-600/30 blur-3xl" />
    <div class="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-cielo-600/25 blur-3xl" />
    <div class="wrap relative pb-20 pt-12 sm:pb-24 sm:pt-20">
      <p class="kicker text-oro-500">{{ kicker }}</p>
      <h1 class="mt-4 font-extrabold leading-[0.95]" :class="due ? 'text-[clamp(1.5rem,5.6vw,4.5rem)]' : 'max-w-4xl text-5xl sm:text-7xl'"><slot name="title">{{ title }}</slot></h1>
      <p v-if="$slots.default" class="mt-6 max-w-2xl text-lg text-white/75"><slot /></p>
      <slot name="extra" />
    </div>
    <RibbonsBand class="absolute inset-x-0 bottom-0 h-12 sm:h-16" />
  </section>
</template>
<script setup lang="ts">defineProps<{ kicker: string; title?: string; due?: boolean }>()</script>
