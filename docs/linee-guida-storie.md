# Linee guida editoriali per le storie dei gruppi

Standard ufficiale per il campo `storia` di ogni gruppo in `db/gruppi.json`. Va letto prima di scrivere o riscrivere qualsiasi scheda. Il riferimento stilistico è la storia dei 20enni New Generation.

## Scopo

Il sito è un archivio storico-culturale del Carnevale del Nordest. Ogni scheda è un articolo editoriale, scritto con la qualità di una pubblicazione giornalistica e culturale: non una scheda compilata, né un comunicato, né un dossier di ricerca. Il lettore deve capire come è nato il gruppo, come è cambiato, come lavora e che ruolo ha nel Carnevale locale.

## Come si scrive

**Apertura.** Quando le fonti lo permettono, si parte da un elemento concreto (un luogo, un oggetto, un episodio) e non da una definizione. L'apertura non anticipa tutto ciò che verrà raccontato.

**Filo narrativo.** Origini, cambi di nome, trasformazioni, difficoltà, interruzioni e ripartenze, modo di lavorare, attività oltre le sfilate. Ogni passaggio conduce al successivo; non è una successione di paragrafi tematici. Nei momenti di svolta si spiegano contesto e conseguenze (per esempio il passaggio generazionale, non solo il cambio di nome). I carri entrano nel racconto solo se servono a capire l'evoluzione.

**Testimonianze.** Aggiungono una voce umana. Si parafrasa e si cita solo quando la frase ha valore espressivo. Mai trascrizioni.

**Struttura.** Non è uguale per tutti: lunghezza e numero di sezioni dipendono dal materiale. Un gruppo con decenni di storia merita un racconto approfondito; uno giovane o poco documentato, un testo breve, senza sezioni né cronologia. Mai riempitivi. I titoli di sezione, se servono, sono semplici e pertinenti, senza riferimenti a date o luoghi e senza intenti letterari.

**Cronologia dei carri.** Sezione separata, solo se i carri documentati sono almeno tre. Una riga per carro: anno (ed edizione, se nota), titolo, tema e tratti distintivi, eventuale piazzamento. La descrizione è proporzionata alle informazioni disponibili: non si inventa nulla per uniformare. Non ripete interi passaggi del racconto, ma conserva l'essenziale.

**Ritmo e lingua.** Italiano naturale, preciso e scorrevole. Paragrafi di lunghezze diverse. Date e numeri solo se servono. Il finale è coerente con la storia, non celebrativo.

## Da evitare

- Fonti dichiarate nel testo («dal reel del…», «il gruppo racconta», «nel post»), date di pubblicazione di post o articoli.
- Frasi costruite per fare effetto, paragrafi che chiudono tutti con una battuta, titoli o transizioni letterarie.
- Grassetti, elenchi puntati nel racconto, enfasi, tono promozionale.
- Collegamenti, emozioni, motivazioni o aneddoti non documentati.
- Telefoni o email dei gruppi.

## Accuratezza

La precisione prevale sempre sulla fluidità.

- Ogni informazione appartiene a una di tre categorie, da tenere distinte nel testo e nel file delle fonti:
  - **confermata** da fonti attendibili (sito ufficiale del Carnevale, stampa, classifiche);
  - **dichiarata** dal gruppo (suoi profili, interviste, componenti): si scrive «secondo i componenti», «il gruppo dichiara»;
  - **incerta**: contraddetta o non verificata; si segnala o si lascia fuori.
- Primati e risultati senza riscontro si presentano come dichiarazioni del gruppo.
- Se le fonti sono discordanti non si sceglie una versione: si segnala.
- Non si attribuiscono al gruppo risultati di altre compagnie. Si mantengono i nomi storici e attuali.
- Non si tolgono informazioni storiche importanti solo perché difficili da inserire.
- I riassunti automatici di una ricerca non sono fonti: si legge la pagina.

## Fonti

Per ogni gruppo si compila un file fuori dal sito, `docs/fonti/<slug>.md`, con le informazioni rilevanti divise in **confermate / dichiarate dal gruppo / incerte**, e per ciascuna la fonte (indirizzo o descrizione). Le fonti ammesse sono: sito ufficiale dei carnevali, stampa locale, Instagram, Facebook, siti dei gruppi, video e audio dei reel (trascritti in locale), documenti ufficiali.

## Formato del campo `storia`

Testo semplice, blocchi separati da una riga vuota:

- `## ` all'inizio del blocco: titolo di sezione;
- blocco di righe `- ANNO | testo`: cronologia dei carri;
- ogni altro blocco: paragrafo. Il primo paragrafo è mostrato un po' più grande come apertura.
