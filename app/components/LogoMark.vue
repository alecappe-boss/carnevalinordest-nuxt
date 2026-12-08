<!-- Logo originale (public/img/logo.jpg), ritagliato tondo in logo-160/480.webp -->
<template>
  <img :src="big ? '/img/logo-480.webp' : '/img/logo-160.webp'" alt="" width="480" height="480" class="rounded-full" :loading="big ? 'lazy' : 'eager'" decoding="async" />
</template>
<script setup lang="ts">defineProps<{ big?: boolean }>()</script>
