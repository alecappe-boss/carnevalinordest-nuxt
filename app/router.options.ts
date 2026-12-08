import { START_LOCATION } from 'vue-router'
import type { RouterConfig } from '@nuxt/schema'
import { useNuxtApp } from '#app/nuxt'

// Cambio pagina: si apre sempre dall'alto, subito. Con `scroll-behavior: smooth` su <html> il ritorno in cima
// di Nuxt diventava uno scorrimento animato che partiva dal punto in cui eri (e bruciava gli effetti a
// comparsa). Le ancore nella stessa pagina restano morbide; "indietro/avanti" torna dov'eri.
// Stessa logica dello scrollBehavior predefinito di Nuxt (attende la fine del caricamento e della transizione).

const strip = (p: string) => p.replace(/\/$/, '')

function hashOffset(selector: string) {
  try {
    const el = document.querySelector(selector)
    const margin = el ? Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0
    return margin + (Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0)
  } catch {
    return 0
  }
}

export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    if (strip(to.path) === strip(from.path)) {
      if (from.hash && !to.hash) return { left: 0, top: 0, behavior: 'instant' }
      if (to.hash) return { el: to.hash, top: hashOffset(to.hash), behavior: 'smooth' }
      return false
    }
    if (to.meta.scrollToTop === false) return false

    const target = () => {
      if (savedPosition) return { ...savedPosition, behavior: 'instant' as const }
      if (to.hash) return { el: to.hash, top: hashOffset(to.hash), behavior: 'instant' as const }
      return { left: 0, top: 0, behavior: 'instant' as const }
    }
    if (from === START_LOCATION) return target()

    const nuxtApp = useNuxtApp()
    return new Promise((resolve) => {
      const doScroll = () => requestAnimationFrame(() => resolve(target()))
      nuxtApp.hooks.hookOnce('page:loading:end', () => {
        const transition = (nuxtApp as any)['~transitionPromise']
        if (transition) transition.then(doScroll)
        else doScroll()
      })
    })
  },
}
