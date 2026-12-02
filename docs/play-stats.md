# STHLM PICKLEBALL RANKING

Rankingen är en lista: hösten plus alla söndagar efter det. 1,4 gäller bara vinster i D1-poolen när ni är 16. D2 och en vanlig söndag räknas som 1. RED D1-listan är medaljörerna, tre namn utan poäng, garanterade till nästa D1-pool. Tabellerna nedan är underlaget, inte två separata poängsystem.

Spelare: 36 · Söndagar: 12 · Matcher spelade: 839

## Seed into local Dynamo

Creates accounts, group **Pickla 4+ Sunday League**, Sunday events + RSVPs, and finished rotating round-robin plays. Match pairings/scores are **synthesized** from each Sunday’s W–L / For–Against (this file has no court-level results).

```bash
docker compose -f docker-compose.local-dev.yml exec api npm run seed:pickla -w @casper/api
```

Log in as **Peter E**: `peter.e@casper.local` → magic link code in Mailpit `http://localhost:8025`.

## RED D1 · garanterade

Vinnaren i seedad Pool A 29 nov, Fredrik S. Gäller nästa seedning om de kommer.

| # | Spelare |
| ---: | --- |
| 1 | Fredrik S |
| 2 | Peter E |
| 3 | Suda T |

## Ranking

36 spelare · 12 söndagar · 839 matcher. Höstlistan plus 29 nov. W–L är faktiska matcher. Tabellen nedan är räknad med 1,25. På sajten räknas en vinst i D1-poolen som 1,4. Övriga vinster räknas som 1. Lika poäng: högst andel vunna bollar.

| # | Player | Sundays | Showed up | Played | W–L | Win% | Points won | Points |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Fredrik S | 2 | 19% | 14 | 12–2 | 86% | 68% | 85 |
| 2 | Tomas T | 6 | 47% | 35 | 27–8 | 77% | 61% | 79 |
| 3 | Peter K | 6 | 54% | 40 | 27–13 | 68% | 55% | 71 |
| 4 | Gustaf G | 1 | 9% | 7 | 6–1 | 86% | 65% | 70 |
| 5 | Peter E | 12 | 100% | 74 | 41–33 | 55% | 52% | 69 |
| 6 | Per-Axel G | 2 | 15% | 11 | 8–3 | 73% | 61% | 67 |
| 7 | Lasse T | 8 | 66% | 49 | 29–20 | 59% | 55% | 66 |
| 8 | Michael J | 4 | 32% | 24 | 15–9 | 63% | 60% | 64 |
| 9 | Björn G | 1 | 9% | 7 | 5–2 | 71% | 62% | 63 |
| 10 | Magnus S | 1 | 9% | 7 | 5–2 | 71% | 59% | 63 |
| 11 | André A | 1 | 9% | 7 | 5–2 | 71% | 57% | 63 |
| 12 | Johan B | 1 | 9% | 7 | 5–2 | 71% | 56% | 63 |
| 13 | Niklas S | 1 | 9% | 7 | 4–3 | 57% | 56% | 63 |
| 14 | Martin H | 2 | 19% | 14 | 9–5 | 64% | 58% | 62 |
| 15 | Daniel G | 9 | 77% | 57 | 29–28 | 51% | 51% | 61 |
| 16 | Suda T | 3 | 24% | 18 | 10–8 | 56% | 53% | 61 |
| 17 | Patrik S | 4 | 30% | 22 | 13–9 | 59% | 54% | 61 |
| 18 | Stewe W | 2 | 15% | 11 | 7–4 | 64% | 56% | 61 |
| 19 | Igor W | 7 | 58% | 43 | 22–21 | 51% | 51% | 58 |
| 20 | Herman S | 7 | 58% | 43 | 21–22 | 49% | 49% | 58 |
| 21 | Robert S | 9 | 78% | 58 | 27–31 | 47% | 48% | 56 |
| 22 | Cuong T | 1 | 7% | 5 | 3–2 | 60% | 51% | 56 |
| 23 | Stefan T | 3 | 23% | 17 | 9–8 | 53% | 51% | 55 |
| 24 | Jessi E | 2 | 15% | 11 | 6–5 | 55% | 49% | 55 |
| 25 | Isabelle E | 7 | 57% | 42 | 18–24 | 43% | 45% | 51 |
| 26 | Anders E | 4 | 34% | 25 | 11–14 | 44% | 52% | 49 |
| 27 | Filip T | 1 | 9% | 7 | 3–4 | 43% | 45% | 47 |
| 28 | Peter H | 3 | 24% | 18 | 7–11 | 39% | 48% | 45 |
| 29 | Andreas H | 12 | 100% | 74 | 20–54 | 27% | 39% | 41 |
| 30 | Catharina S | 1 | 9% | 7 | 2–5 | 29% | 41% | 39 |
| 31 | Mårre S | 3 | 26% | 19 | 5–14 | 26% | 39% | 35 |
| 32 | Erik A | 5 | 45% | 33 | 8–25 | 24% | 39% | 33 |
| 33 | Robert K | 1 | 9% | 7 | 1–6 | 14% | 34% | 32 |
| 34 | Jonatan S | 1 | 9% | 7 | 1–6 | 14% | 33% | 32 |
| 35 | Hildo S | 1 | 9% | 7 | 1–6 | 14% | 31% | 32 |
| 36 | Hanna T | 1 | 7% | 5 | 0–5 | 0% | 29% | 28 |

## Seed · TOP 10

T.o.m. 22 nov. 29 nov är inte med.

| # | Player | W–L | Win% | Points won | Sundays | Showed up | Points |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Tomas T | 27–8 | 77% | 61% | 6 | 52% | 79 |
| 2 | Peter K | 27–13 | 68% | 55% | 6 | 60% | 71 |
| 3 | Fredrik S | 6–1 | 86% | 66% | 1 | 10% | 70 |
| 4 | Gustaf G | 6–1 | 86% | 65% | 1 | 10% | 70 |
| 5 | Per-Axel G | 8–3 | 73% | 61% | 2 | 16% | 67 |
| 6 | Lasse T | 29–20 | 59% | 55% | 8 | 73% | 66 |
| 7 | Peter E | 36–31 | 54% | 52% | 11 | 100% | 64 |
| 8 | Michael J | 15–9 | 62% | 60% | 4 | 36% | 64 |
| 9 | Björn G | 5–2 | 71% | 62% | 1 | 10% | 63 |
| 10 | Johan B | 5–2 | 71% | 56% | 1 | 10% | 63 |

| Date | Winner | Runner-up |
| --- | --- | --- |
| söndag 16 aug | Michael J | Peter E |
| söndag 23 aug | Per-Axel G | Tomas T |
| söndag 30 aug | Patrik S | Tomas T |
| söndag 6 sep | Lasse T | Tomas T |
| söndag 13 sep | Robert S | Per-Axel G |
| söndag 20 sep | Peter E | Michael J |
| söndag 4 okt | Daniel G | Martin H |
| söndag 11 okt | Peter K | Michael J |
| söndag 8 nov · Pool 1 | Peter K | Stefan T |
| söndag 8 nov · Pool 2 | Tomas T | Stewe W |
| söndag 15 nov | Tomas T | Lasse T |
| söndag 22 nov · Pool A | Fredrik S | Gustaf G |
| söndag 22 nov · Pool B | Igor W | Lasse T |
| söndag 29 nov · RED D1 | Fredrik S | Peter E |
| söndag 29 nov · RED D2 | Igor W | Magnus S |

**Rankingpoäng**

- Alla matcher slås ihop till en vinstprocent
- Närvaro ger +1 per söndag
- En stark söndag räcker inte — du behöver spela fler
- `poäng = vinst% + söndagar`

Alla som har spelat är med. En enstaka kväll kan inte ta förstaplatsen.

**Pooler**

- 4 / 8 / 12: en grupp, vinster räknas som 1
- 16: RED D1 och RED D2, 8 + 8
- RED D1-poolen = förra medaljörerna är garanterade om de kommer. Övriga platser seedas från rankingen och DUPR
- Ingen STHLM och ingen DUPR: D2 (16) eller lägst i gruppen (färre)

### För nördarna

```
poäng = ((vinster + 3) / (matcher + 6)) × 100 + söndagar
```

**Spelare A** · 10–4 · 14 matcher · 3 söndagar

```
((10 + 3) / (14 + 6)) × 100 + 3
= (13 / 20) × 100 + 3
= 65 + 3
= 68
```

**Spelare B** · 18–18 · 36 matcher · 6 söndagar

```
((18 + 3) / (36 + 6)) × 100 + 6
= (21 / 42) × 100 + 6
= 50 + 6
= 56
```

## Seed · tabell t.o.m. 22 nov

| # | Player | Sundays | Showed up | Played | W–L | Win% | Points won | Points |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | Tomas T | 6 | 52% | 35 | 27–8 | 77% | 61% | 79 |
| 2 | Peter K | 6 | 60% | 40 | 27–13 | 68% | 55% | 71 |
| 3 | Fredrik S | 1 | 10% | 7 | 6–1 | 86% | 66% | 70 |
| 4 | Gustaf G | 1 | 10% | 7 | 6–1 | 86% | 65% | 70 |
| 5 | Per-Axel G | 2 | 16% | 11 | 8–3 | 73% | 61% | 67 |
| 6 | Lasse T | 8 | 73% | 49 | 29–20 | 59% | 55% | 66 |
| 7 | Peter E | 11 | 100% | 67 | 36–31 | 54% | 52% | 64 |
| 8 | Michael J | 4 | 36% | 24 | 15–9 | 62% | 60% | 64 |
| 9 | Björn G | 1 | 10% | 7 | 5–2 | 71% | 62% | 63 |
| 10 | Johan B | 1 | 10% | 7 | 5–2 | 71% | 56% | 63 |
| 11 | Martin H | 2 | 21% | 14 | 9–5 | 64% | 58% | 62 |
| 12 | Patrik S | 4 | 33% | 22 | 13–9 | 59% | 54% | 61 |
| 13 | Stewe W | 2 | 16% | 11 | 7–4 | 64% | 56% | 61 |
| 14 | Robert S | 8 | 76% | 51 | 26–25 | 51% | 49% | 59 |
| 15 | Daniel G | 8 | 75% | 50 | 25–25 | 50% | 50% | 58 |
| 16 | Herman S | 6 | 54% | 36 | 18–18 | 50% | 49% | 56 |
| 17 | Cuong T | 1 | 7% | 5 | 3–2 | 60% | 51% | 56 |
| 18 | Stefan T | 3 | 25% | 17 | 9–8 | 53% | 51% | 55 |
| 19 | Suda T | 2 | 16% | 11 | 6–5 | 55% | 51% | 55 |
| 20 | Jessi E | 2 | 16% | 11 | 6–5 | 55% | 49% | 55 |
| 21 | Isabelle E | 6 | 52% | 35 | 17–18 | 49% | 48% | 55 |
| 22 | Igor W | 6 | 54% | 36 | 17–19 | 47% | 50% | 54 |
| 23 | Anders E | 3 | 27% | 18 | 8–10 | 44% | 52% | 49 |
| 24 | Peter H | 3 | 27% | 18 | 7–11 | 39% | 48% | 45 |
| 25 | Andreas H | 11 | 100% | 67 | 17–50 | 25% | 39% | 38 |
| 26 | Mårre S | 3 | 28% | 19 | 5–14 | 26% | 39% | 35 |
| 27 | Erik A | 4 | 39% | 26 | 6–20 | 23% | 38% | 32 |
| 28 | Robert K | 1 | 10% | 7 | 1–6 | 14% | 34% | 32 |
| 29 | Jonatan S | 1 | 10% | 7 | 1–6 | 14% | 33% | 32 |
| 30 | Hildo S | 1 | 10% | 7 | 1–6 | 14% | 31% | 32 |
| 31 | Hanna T | 1 | 7% | 5 | 0–5 | 0% | 29% | 28 |

## Omgång 1 · söndag 16 aug

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Michael J | 4–1 | 80% | 49 | 27 | +22 |
| 2 | Peter E | 3–2 | 60% | 52 | 32 | +20 |
| 3 | Isabelle E | 3–2 | 60% | 45 | 42 | +3 |
| 4 | Cuong T | 3–2 | 60% | 45 | 43 | +2 |
| 5 | Igor W | 3–2 | 60% | 44 | 43 | +1 |
| 6 | Anders E | 2–3 | 40% | 36 | 40 | −4 |
| 7 | Andreas H | 2–3 | 40% | 32 | 44 | −12 |
| 8 | Hanna T | 0–5 | 0% | 23 | 55 | −32 |

## Omgång 2 · söndag 23 aug

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Per-Axel G | 4–1 | 80% | 47 | 31 | +16 |
| 2 | Tomas T | 3–2 | 60% | 47 | 35 | +12 |
| 3 | Herman S | 3–2 | 60% | 47 | 39 | +8 |
| 4 | Lasse T | 3–2 | 60% | 43 | 38 | +5 |
| 5 | Daniel G | 3–2 | 60% | 42 | 37 | +5 |
| 6 | Patrik S | 3–2 | 60% | 42 | 42 | 0 |
| 7 | Andreas H | 3–2 | 60% | 42 | 44 | −2 |
| 8 | Peter H | 2–3 | 40% | 44 | 41 | +3 |
| 9 | Igor W | 2–3 | 40% | 43 | 40 | +3 |
| 10 | Peter E | 2–3 | 40% | 44 | 45 | −1 |
| 11 | Isabelle E | 2–3 | 40% | 40 | 51 | −11 |
| 12 | Jonas O | 0–5 | 0% | 17 | 55 | −38 |

## Omgång 3 · söndag 30 aug

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Patrik S | 4–1 | 80% | 53 | 26 | +27 |
| 2 | Tomas T | 4–1 | 80% | 51 | 27 | +24 |
| 3 | Herman S | 4–1 | 80% | 47 | 45 | +2 |
| 4 | Peter E | 3–2 | 60% | 46 | 35 | +11 |
| 5 | Stewe W | 3–2 | 60% | 44 | 42 | +2 |
| 6 | Jessi E | 3–2 | 60% | 41 | 43 | −2 |
| 7 | Robert S | 2–3 | 40% | 40 | 42 | −2 |
| 8 | Suda T | 2–3 | 40% | 39 | 46 | −7 |
| 9 | Isabelle E | 2–3 | 40% | 37 | 47 | −10 |
| 10 | Lasse T | 1–4 | 20% | 43 | 49 | −6 |
| 11 | Stefan T | 1–4 | 20% | 32 | 45 | −13 |
| 12 | Andreas H | 1–4 | 20% | 27 | 53 | −26 |

## Omgång 4 · söndag 6 sep

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Lasse T | 5–1 | 83% | 58 | 32 | +26 |
| 2 | Tomas T | 4–2 | 67% | 53 | 35 | +18 |
| 3 | Herman S | 4–2 | 67% | 48 | 43 | +5 |
| 4 | Daniel G | 3–3 | 50% | 50 | 48 | +2 |
| 5 | Robert S | 3–3 | 50% | 47 | 49 | −2 |
| 6 | Peter E | 2–4 | 33% | 45 | 50 | −5 |
| 7 | Isabelle E | 2–4 | 33% | 42 | 55 | −13 |
| 8 | Andreas H | 1–5 | 17% | 29 | 60 | −31 |

## Omgång 5 · söndag 13 sep

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Robert S | 5–1 | 83% | 61 | 48 | +13 |
| 2 | Per-Axel G | 4–2 | 67% | 62 | 40 | +22 |
| 3 | Tomas T | 4–2 | 67% | 62 | 45 | +17 |
| 4 | Stefan T | 4–2 | 67% | 58 | 46 | +12 |
| 5 | Suda T | 4–2 | 67% | 54 | 43 | +11 |
| 6 | Patrik S | 4–2 | 67% | 51 | 44 | +7 |
| 7 | Daniel G | 3–3 | 50% | 53 | 50 | +3 |
| 8 | Lasse T | 2–4 | 33% | 51 | 54 | −3 |
| 9 | Herman S | 2–4 | 33% | 49 | 60 | −11 |
| 10 | Peter E | 2–4 | 33% | 45 | 61 | −16 |
| 11 | Andreas H | 1–5 | 17% | 33 | 60 | −27 |
| 12 | Igor W | 1–5 | 17% | 37 | 65 | −28 |

## Omgång 6 · söndag 20 sep

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Peter E | 5–1 | 83% | 65 | 41 | +24 |
| 2 | Michael J | 4–2 | 67% | 60 | 31 | +29 |
| 3 | Daniel G | 4–2 | 67% | 57 | 45 | +12 |
| 4 | Peter K | 4–2 | 67% | 56 | 51 | +5 |
| 5 | Peter H | 2–4 | 33% | 47 | 50 | −3 |
| 6 | Mårre S | 2–4 | 33% | 49 | 59 | −10 |
| 7 | Andreas H | 2–4 | 33% | 31 | 58 | −27 |
| 8 | Erik A | 1–5 | 17% | 33 | 63 | −30 |

## Omgång 7 · söndag 4 okt

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Daniel G | 6–1 | 86% | 75 | 53 | +22 |
| 2 | Martin H | 5–2 | 71% | 69 | 49 | +20 |
| 3 | Lasse T | 5–2 | 71% | 63 | 59 | +4 |
| 4 | Igor W | 4–3 | 57% | 61 | 59 | +2 |
| 5 | Peter E | 3–4 | 43% | 65 | 68 | −3 |
| 6 | Peter K | 2–5 | 29% | 61 | 67 | −6 |
| 7 | Robert S | 2–5 | 29% | 57 | 70 | −13 |
| 8 | Andreas H | 1–6 | 14% | 47 | 73 | −26 |

## Omgång 8 · söndag 11 okt

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Peter K | 6–1 | 86% | 76 | 49 | +27 |
| 2 | Michael J | 5–2 | 71% | 69 | 43 | +26 |
| 3 | Peter E | 5–2 | 71% | 64 | 53 | +11 |
| 4 | Robert S | 4–3 | 57% | 61 | 56 | +5 |
| 5 | Andreas H | 3–4 | 43% | 59 | 62 | −3 |
| 6 | Peter H | 3–4 | 43% | 55 | 69 | −14 |
| 7 | Daniel G | 1–6 | 14% | 52 | 68 | −16 |
| 8 | Robert K | 1–6 | 14% | 40 | 76 | −36 |

## Pool 1 · söndag 8 nov

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Peter K | 6–0 | 100% | 66 | 43 | +23 |
| 2 | Stefan T | 4–2 | 67% | 53 | 44 | +9 |
| 3 | Lasse T | 3–3 | 50% | 57 | 52 | +5 |
| 4 | Robert S | 3–3 | 50% | 50 | 47 | +3 |
| 5 | Jessi E | 3–3 | 50% | 52 | 54 | −2 |
| 6 | Michael J | 2–4 | 33% | 49 | 51 | −2 |
| 7 | Igor W | 2–4 | 33% | 51 | 56 | −5 |
| 8 | Mårre S | 1–5 | 17% | 34 | 65 | −31 |

## Pool 2 · söndag 8 nov

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Tomas T | 6–0 | 100% | 66 | 35 | +31 |
| 2 | Stewe W | 4–2 | 67% | 55 | 35 | +20 |
| 3 | Daniel G | 4–2 | 67% | 53 | 56 | −3 |
| 4 | Peter E | 3–3 | 50% | 49 | 53 | −4 |
| 5 | Anders E | 2–4 | 33% | 49 | 48 | +1 |
| 6 | Patrik S | 2–4 | 33% | 47 | 55 | −8 |
| 7 | Erik A | 2–4 | 33% | 42 | 56 | −14 |
| 8 | Andreas H | 1–5 | 17% | 37 | 60 | −23 |

## Omgång 10 · söndag 15 nov

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Tomas T | 6–1 | 86% | 72 | 45 | +27 |
| 2 | Lasse T | 5–2 | 71% | 71 | 39 | +32 |
| 3 | Björn G | 5–2 | 71% | 71 | 43 | +28 |
| 4 | Peter E | 5–2 | 71% | 63 | 57 | +6 |
| 5 | Isabelle E | 4–3 | 57% | 63 | 53 | +10 |
| 6 | Robert S | 4–3 | 57% | 61 | 56 | +5 |
| 7 | Peter K | 4–3 | 57% | 59 | 56 | +3 |
| 8 | Herman S | 3–4 | 43% | 54 | 54 | 0 |
| 9 | Andreas H | 2–5 | 29% | 42 | 67 | −25 |
| 10 | Erik A | 2–5 | 29% | 42 | 68 | −26 |
| 11 | Daniel G | 1–6 | 14% | 52 | 70 | −18 |
| 12 | Hildo S | 1–6 | 14% | 34 | 76 | −42 |

## Pool A · söndag 22 nov

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Fredrik S | 6–1 | 86% | 73 | 38 | +35 |
| 2 | Gustaf G | 6–1 | 86% | 70 | 38 | +32 |
| 3 | Anders E | 4–3 | 57% | 59 | 43 | +16 |
| 4 | Isabelle E | 4–3 | 57% | 56 | 54 | +2 |
| 5 | Peter E | 3–4 | 43% | 57 | 54 | +3 |
| 6 | Robert S | 3–4 | 43% | 43 | 65 | −22 |
| 7 | Erik A | 1–6 | 14% | 38 | 70 | −32 |
| 8 | Jonatan S | 1–6 | 14% | 34 | 68 | −34 |

## Pool B · söndag 22 nov

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Igor W | 5–2 | 71% | 67 | 45 | +22 |
| 2 | Lasse T | 5–2 | 71% | 64 | 42 | +22 |
| 3 | Johan B | 5–2 | 71% | 65 | 51 | +14 |
| 4 | Peter K | 5–2 | 71% | 63 | 50 | +13 |
| 5 | Martin H | 4–3 | 57% | 62 | 46 | +16 |
| 6 | Herman S | 2–5 | 29% | 47 | 66 | −19 |
| 7 | Mårre S | 2–5 | 29% | 41 | 67 | −26 |
| 8 | Andreas H | 0–7 | 0% | 35 | 77 | −42 |

## RED D1 · söndag 29 nov

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Fredrik S | 6–1 | 86% | 74 | 32 | +42 |
| 2 | Peter E | 5–2 | 71% | 58 | 54 | +4 |
| 3 | Suda T | 4–3 | 57% | 59 | 45 | +14 |
| 4 | Niklas S | 4–3 | 57% | 61 | 48 | +13 |
| 5 | Daniel G | 4–3 | 57% | 56 | 50 | +6 |
| 6 | Herman S | 3–4 | 43% | 51 | 53 | −2 |
| 7 | Robert S | 1–6 | 14% | 38 | 72 | −34 |
| 8 | Isabelle E | 1–6 | 14% | 29 | 72 | −43 |

## RED D2 · söndag 29 nov

| # | Player | W–L | Win% | For | Against | +/− |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | Igor W | 5–2 | 71% | 71 | 49 | +22 |
| 2 | Magnus S | 5–2 | 71% | 68 | 47 | +21 |
| 3 | André A | 5–2 | 71% | 72 | 55 | +17 |
| 4 | Anders E | 3–4 | 43% | 61 | 61 | 0 |
| 5 | Filip T | 3–4 | 43% | 54 | 66 | −12 |
| 6 | Andreas H | 3–4 | 43% | 55 | 71 | −16 |
| 7 | Erik A | 2–5 | 29% | 55 | 67 | −12 |
| 8 | Catharina S | 2–5 | 29% | 48 | 68 | −20 |
