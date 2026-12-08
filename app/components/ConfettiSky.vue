<!-- Coriandoli e stelle filanti su canvas: leggeri, si fermano fuori schermo e con "riduci movimento" -->
<template><canvas ref="cv" class="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" /></template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ density?: number }>(), { density: 70 })
const cv = ref<HTMLCanvasElement>()
const COLORS = ['#eb2484', '#fbc314', '#fdef59', '#098be2', '#914bb7', '#01b79c', '#fda339', '#ffffff']
const avvia = () => {
  const c = cv.value!, ctx = c.getContext('2d')!
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let w = 0, h = 0, raf = 0, visible = true, mx = 0
  const dpr = Math.min(devicePixelRatio || 1, 1.5)
  const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
  resize()
  const n = Math.round(props.density * Math.min(1, w / 1200) + 20)
  const P = Array.from({ length: n }, () => ({
    x: Math.random() * w, y: Math.random() * h, s: 4 + Math.random() * 7, r: Math.random() * 6.28,
    vr: (Math.random() - 0.5) * 0.08, vy: 0.35 + Math.random() * 0.9, sw: Math.random() * 6.28,
    c: COLORS[Math.floor(Math.random() * COLORS.length)]!, k: Math.random() < 0.25 ? 1 : 0, z: 0.5 + Math.random() * 0.8,
  }))
  let ultimo = 0
  const draw = (t = 0) => {
    if (t && t - ultimo < 32) { if (!still && visible) raf = requestAnimationFrame(draw); return }
    ultimo = t
    ctx.clearRect(0, 0, w, h)
    for (const p of P) {
      if (!still) { p.y += p.vy * p.z; p.sw += 0.02; p.x += Math.sin(p.sw) * 0.6 + mx * p.z; p.r += p.vr }
      if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w }
      if (p.x > w + 20) p.x = -20; if (p.x < -20) p.x = w + 20
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = 0.55 + p.z * 0.35; ctx.fillStyle = p.c
      if (p.k) { ctx.beginPath(); ctx.arc(0, 0, p.s * 0.45, 0, 6.28); ctx.fill() }
      else ctx.fillRect(-p.s / 2, -p.s * 0.3, p.s, p.s * 0.6 * Math.abs(Math.cos(p.sw * 2)) + 1)
      ctx.restore()
    }
    if (!still && visible) raf = requestAnimationFrame(draw)
  }
  const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; cancelAnimationFrame(raf); if (visible) draw() })
  io.observe(c)
  const move = (e: PointerEvent) => (mx = (e.clientX / innerWidth - 0.5) * 0.8)
  addEventListener('resize', resize); addEventListener('pointermove', move, { passive: true })
  draw()
  fermo = () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize); removeEventListener('pointermove', move) }
}
let fermo = () => {}
let idle = 0
onMounted(() => {
  // parte a pagina ormai carica, così non pesa sul primo rendering
  const ric = (window as any).requestIdleCallback as undefined | ((f: () => void, o?: object) => number)
  idle = ric ? ric(avvia, { timeout: 2500 }) : (setTimeout(avvia, 1200) as unknown as number)
})
onBeforeUnmount(() => { (window as any).cancelIdleCallback?.(idle); clearTimeout(idle); fermo() })
</script>
