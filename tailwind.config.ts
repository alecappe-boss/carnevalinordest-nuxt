import type { Config } from 'tailwindcss'
// Colori misurati il 2026-12-08 su public/img/logo.jpg e public/img/banner.webp (media dei pixel per zona)
export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        // notte-800 = fondo del logo; notte-900 = blu scuro del banner
        notte: { 950: '#061a36', 900: '#072851', 800: '#223578', 700: '#2f4590', 600: '#4560b3', 200: '#c7d0f0', 100: '#e4e8f8' },
        // oro-400 = lettere del logo; oro-500 = giallo dei nastri del banner
        oro: { 600: '#dca600', 500: '#fbc314', 400: '#fdef59', 100: '#fff6c4' },
        magenta: { 600: '#d71489', 500: '#eb2484', 100: '#fde0ee' }, // banner / cappello del logo
        viola: { 600: '#7a3a9e', 500: '#914bb7', 100: '#f0e4f7' },   // punta centrale del cappello
        menta: { 500: '#01b79c', 100: '#d4f5ee' },                   // punta destra del cappello
        arancio: { 500: '#fda339' },                                 // ombra della maschera
        carta: { 50: '#fdfbf5', 100: '#f8f3e6', 200: '#efe6cf' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'],
        hand: ['"Caveat Variable"', 'cursive'], // solo per le didascalie a pennarello delle card dei gruppi
      },
      keyframes: { marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } } },
      animation: { marquee: 'marquee 40s linear infinite' },
    },
  },
}
