<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <main class="relative flex flex-1 items-center overflow-hidden bg-notte-950 text-white">
      <ConfettiSky :density="50" />
      <div class="wrap relative py-24 text-center">
        <p class="font-display text-[8rem] font-extrabold leading-none text-oro-500 sm:text-[12rem]">{{ error?.statusCode ?? 404 }}</p>
        <h1 class="mt-4 text-3xl font-extrabold sm:text-5xl">Questa pagina ha perso la sfilata.</h1>
        <button class="btn-oro mt-10" @click="clearError({ redirect: '/' })">Torna alla home</button>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
<script setup lang="ts">defineProps<{ error: { statusCode?: number } | null }>()</script>
