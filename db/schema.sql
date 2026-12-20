-- Carnevali Nordest — schema del database (SQLite)
-- Colonna `demo` = 1 sui dati fittizi: si cancellano con  DELETE FROM <tabella> WHERE demo = 1;

CREATE TABLE province (
  slug      TEXT PRIMARY KEY,          -- venezia, treviso, ...
  nome      TEXT NOT NULL,
  regione   TEXT NOT NULL,             -- Veneto | Friuli-Venezia Giulia
  principale INTEGER NOT NULL DEFAULT 0 -- 1 = provincia in evidenza (VE, TV, PD)
);

CREATE TABLE comuni (
  slug      TEXT PRIMARY KEY,
  nome      TEXT NOT NULL,
  provincia TEXT NOT NULL REFERENCES province(slug)
);

CREATE TABLE gruppi (
  id          INTEGER PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  nome        TEXT NOT NULL,
  comune      TEXT REFERENCES comuni(slug),
  fondazione  INTEGER,                 -- anno di fondazione (NULL = non noto)
  storia      TEXT,                    -- testo libero (NULL = da cercare)
  foto        TEXT,                    -- percorso della foto di gruppo in public/gruppi
  instagram   TEXT,                    -- nome del profilo Instagram, senza @
  facebook    TEXT,                    -- URL della pagina Facebook
  sito        TEXT,                    -- URL del sito web
  demo        INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE sfilate (
  id        INTEGER PRIMARY KEY,
  anno      INTEGER NOT NULL,
  data      TEXT NOT NULL,             -- YYYY-MM-DD
  orario    TEXT,                      -- es. 14:30
  comune    TEXT NOT NULL REFERENCES comuni(slug),
  titolo    TEXT NOT NULL,
  stato     TEXT NOT NULL DEFAULT 'in programma',
              -- in programma | confermata | rinviata | annullata | svolta
  nuova_data TEXT,                     -- se rinviata
  note      TEXT,
  -- scheda della sfilata (tutti facoltativi: la pagina mostra solo quello che c'è)
  locandina   TEXT,                    -- file in /public/locandine (es. /locandine/jesolo-2027.jpg)
  percorso    TEXT,                    -- descrizione del percorso
  mappa       TEXT,                    -- link a Google Maps del percorso
  demo      INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX idx_sfilate_anno ON sfilate(anno, data);

CREATE TABLE partecipazioni (          -- quale gruppo sfila a quale sfilata
  sfilata INTEGER NOT NULL REFERENCES sfilate(id),
  gruppo  INTEGER NOT NULL REFERENCES gruppi(id),
  PRIMARY KEY (sfilata, gruppo)
);

CREATE TABLE media (                   -- foto e video, per gruppo e per anno
  id        INTEGER PRIMARY KEY,
  gruppo    INTEGER NOT NULL REFERENCES gruppi(id),
  sfilata   INTEGER REFERENCES sfilate(id),
  anno      INTEGER NOT NULL,
  tipo      TEXT NOT NULL CHECK (tipo IN ('foto','video')),
  titolo    TEXT NOT NULL,
  url       TEXT,                      -- file in /public/media o link YouTube; NULL = segnaposto
  tonalita  INTEGER NOT NULL DEFAULT 0, -- solo per il segnaposto colorato (0-360)
  demo      INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX idx_media_gruppo ON media(gruppo, anno);

CREATE TABLE news (
  id        INTEGER PRIMARY KEY,
  slug      TEXT NOT NULL UNIQUE,
  titolo    TEXT NOT NULL,
  data      TEXT NOT NULL,             -- YYYY-MM-DD
  categoria TEXT NOT NULL,             -- rinvio | novita | resoconto | avviso
  estratto  TEXT NOT NULL,
  corpo     TEXT NOT NULL,             -- paragrafi separati da riga vuota
  sfilata   INTEGER REFERENCES sfilate(id),
  demo      INTEGER NOT NULL DEFAULT 0
);

-- Video reali del canale YouTube (letti da db/youtube.json; non sono dati fittizi)
CREATE TABLE youtube (
  id        TEXT PRIMARY KEY,          -- codice del video su YouTube
  titolo    TEXT NOT NULL,
  comune    TEXT,                      -- ricavato dal titolo
  sigla     TEXT,                      -- sigla di provincia, se presente nel titolo
  data      TEXT NOT NULL,             -- data della sfilata (YYYY-MM-DD), dal titolo
  anno      INTEGER NOT NULL,
  visualizzazioni TEXT,
  copertina INTEGER NOT NULL DEFAULT 0,  -- 1 = miniatura scelta come copertina della card dell'anno
  sfilata   INTEGER REFERENCES sfilate(id) -- la sfilata del calendario a cui appartiene il video
);
CREATE INDEX idx_youtube_anno ON youtube(anno, data DESC);
