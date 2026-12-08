// v-reveal: comparsa morbida allo scroll. Senza JS o con "riduci movimento" il contenuto è subito visibile.
export default defineNuxtPlugin((nuxtApp) => {
  let io: IntersectionObserver | null = null
  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({}),
    mounted(el: HTMLElement, b) {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const r = el.getBoundingClientRect()
      if (r.top < innerHeight * 0.9) return // già in vista: niente animazione
      el.classList.add('reveal')
      if (b.value) el.style.transitionDelay = `${b.value}ms`
      io ??= new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('reveal-in'); io!.unobserve(e.target) }
      }), { rootMargin: '0px 0px -8% 0px' })
      io.observe(el)
    },
  })
})
