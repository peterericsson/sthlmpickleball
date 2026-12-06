# STHLM PICKLEBALL RANKING

Ranking och seed för söndagsspel i Stockholm (Red 4+ Advanced).

## Filer

| Fil | Vad |
| --- | --- |
| [sthlm-ranking.md](sthlm-ranking.md) | Regler: RED D1 / D2, DUPR, wildcards, 4–12 vs 16 |
| [play-stats.md](play-stats.md) | Äldre utskrift t.o.m. 22 nov, räknad med 1,25 |
| [ranking-history.md](ranking-history.md) | Ranking efter varje söndag, samma formel som sajten. Siffrorna ligger i `data/rankings/`. Gömd sida: `/historik` |
| [players.md](players.md) | Huvudlista. Samma rader som `data/players.json`: DUPR-id och nuvarande DUPR |
| [sunday-29-nov.md](sunday-29-nov.md) | Första splittten, 29 nov |
| [sunday-6-dec.md](sunday-6-dec.md) | Utskrift av Red 6 dec. Pool A banor 5–6, pool B 7–8 |
| [messenger-mall.md](messenger-mall.md) | Text att klistra in i Messenger-gruppen |
| [players-seed.csv](players-seed.csv) | Tidig CSV, bara fyra spelare |
| `*.pdf` | Utskrifter av tabellerna |

Cursor-canvas för det här repot: `play-stats`, `sunday-29-nov`, `sunday-pools`.

## Fler mappar

| Mapp | Vad |
| --- | --- |
| [club](club/) | Föreningen STHLM PICKLEBALL CLUB |
| [spt-rydbo-mars-2027](spt-rydbo-mars-2027/) | SvPF Nivå på Rydbo 360, 5–7 mars 2027 |

## Sajt

Lokal sajt körs i Docker från repots rot: `docker compose up --build`, sedan http://localhost:5173. Poängen räknas i `packages/ranking` från `data/sundays`. Publicerad sajt: https://pickleplay.se/sthlm/.
