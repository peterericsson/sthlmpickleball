# STHLM PICKLEBALL RANKING

Ranking och seed för söndagsspel i Stockholm (Red 4+ Advanced).

## Filer

| Fil | Vad |
| --- | --- |
| [sthlm-ranking.md](sthlm-ranking.md) | Regler: RED D1 / D2, DUPR, wildcards, 4–12 vs 16 |
| [play-stats.md](play-stats.md) | Ranking, RED D1-garanti och seed t.o.m. 22 nov |
| [players.md](players.md) | Huvudlista. Samma rader som `data/players.json`: DUPR-id och nuvarande DUPR |
| [sunday-29-nov.md](sunday-29-nov.md) | Första splittten, 29 nov |
| [messenger-mall.md](messenger-mall.md) | Text att klistra in i Messenger-gruppen |
| [players-seed.csv](players-seed.csv) | Tidig CSV, bara fyra spelare |
| `*.pdf` | Utskrifter av tabellerna |

Cursor-canvas för det här repot: `play-stats`, `sunday-29-nov`, `sunday-pools`.

## Sajt

Lokal sajt körs i Docker från repots rot: `docker compose up --build`, sedan http://localhost:5173. Poängen räknas i `packages/ranking` från `data/sundays`. Publicerad sajt: https://pickleplay.se/sthlm/.
