# Carnevali Nordest — dati di progetto

Sito personale (non un'azienda): racconta le sfilate di carnevale di Veneto e Friuli.

## Profili
- Instagram: https://www.instagram.com/carnevali_nordest/ (aperto l'11/01/2025; bio: "Racconto i carnevali del Nordest", "ragazzo di 20 anni con la passione per il carnevale")
- YouTube: https://www.youtube.com/@carnevali-nordest
- Facebook: pagina aperta a dicembre 2026, indirizzo da inserire in `app/composables/useSocial.ts`

## Decisioni del titolare (2026-12-08)
- Foto di tutti, minorenni compresi. In footer/contatti c'è la via per chiedere la rimozione.
- Area: solo Veneto e Friuli. In evidenza le province VE, TV, PD; uscite occasionali a RO (Rosolina Mare), VI (Pojana Maggiore), UD, PN.
- Il calendario lo aggiorna lui durante la stagione (anche rinvii).
- Nessuna collaborazione con altre pagine.
- Pagina Notizie (non newsletter). Contenuti in un database.
- Dominio: non ancora scelto (in nuxt.config c'è un segnaposto).

## Palette (misurata il 2026-12-08: media dei pixel per zona)
- Da public/img/logo.jpg (fornito dal titolare): fondo blu #223578, lettere gialle #fdef59, cappello magenta #eb2484 / viola #914bb7 / menta #01b79c, ombra maschera arancio #fda339
- Da public/img/banner.webp (fornito dal titolare): blu scuro #072851, giallo nastri #fbc314, azzurro nastri #098be2, magenta #d71489

## Immagini
- public/img/logo.jpg e banner.webp: originali forniti dal titolare in chat (2026-12-08)
- Derivati: logo-160/480.webp (ritaglio tondo), banner-1000.webp, /favicon.png, /apple-touch-icon.png, /og-image.jpg (1200x630)
- og:image è relativo: renderlo assoluto quando c è il dominio

## Dati
- Database SQLite in `db/carnevali.sqlite`, schema in `db/schema.sql`, `npm run db:seed` lo ricrea.
- Il calendario 2027 è reale (db/sfilate-2027.json: locandine e segnalazioni). Sono FITTIZI gruppi di prova, foto/video e notizie sono FITTIZI (colonna demo = 1). Province e comuni sono reali.
