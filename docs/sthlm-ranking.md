# STHLM PICKLEBALL RANKING

En ranking att plocka från. DUPR för den som är ny hos oss.

## Nivåer

Just nu kör vi **Red** (4+ Advanced). Fler färger kan tillkomma:

| Färg | Nivå | Namn |
| --- | --- | --- |
| Black | 5+ | Elite |
| **Red** | **4+** | **Advanced** |
| Blue | 3+ | Intermediate |
| Green | 2+ | Beginners |

Inom en färg: **D1** och **D2**. Exempel: **RED D1**, **RED D2**.

## Det du säger nästa söndag

- **4, 8 eller 12 spelare:** en grupp. Alla spelar. Vinster räknas som vanligt, 1.
- **16 spelare:** två grupper. **RED D1** och **RED D2**. Alla spelar, 8 + 8, 7 rundor. Bara vinster i D1-poolen räknas som 1,4.
- Stockholm räknas mer ju fler söndagar du spelat hos oss. Är du ny räknas DUPR mer.

## Två listor

| Lista | Vad den är |
| --- | --- |
| **Ranking** | Höstlistan, och alla söndagar efter det. Den här plus DUPR seedar. |
| **Direktkval** | Ett namn. Vinnaren i senaste omgången är direktkvalificerad nästa gång, om de kommer. |

Du kan stå på båda. Rankingpoängen finns bara på den första listan.

En vinst i D1-poolen, när ni är 16, räknas som **1,4**. Allt annat räknas som 1: D2-poolen, och en söndag med 4, 8 eller 12. Förlust räknas som 1. En 4–3 i D1-poolen väger mer än en 5–2 en vanlig söndag, och mindre än en 6–1. Ingenting tas bort.

## När vi är 16

8 platser i RED D1-poolen.

1. **1 garanterad** — vinnaren från förra omgången, om de kommer. Platsen följer inte med nedåt. Är vinnaren borta ärver tvåan den inte.
2. **7 övriga** — seed med ranking och DUPR, bland alla andra som kommer.

Efter varje omgång är vinnaren direktkvalificerad nästa gång. Det gäller även en omgång med 4, 8 eller 12 som spelas som en grupp. Regeln gäller från 13 dec 2026; dessförinnan krävdes en seedad pool.

Ingen STHLM och ingen DUPR går alltid till **RED D2**.

Spelar ni 4, 8 eller 12 är det en grupp. Vinsterna räknas som 1. Vinnaren blir direktkvalificerad till nästa omgång, precis som på en seedad söndag.

## Nya spelare

Inte på listan, men har DUPR → DUPR-seed. Hög DUPR kan ta en av de öppna platserna i RED D1. Efter den söndagen är de med på den lista de spelade i.

Ingen DUPR och ingen STHLM → **RED D2** (16) eller **lägst i gruppen** (4 / 8 / 12).

## Hur vi seedar en söndag

Stockholm väger tyngre ju fler söndagar du spelat hos oss. DUPR väger tyngre om du är ny.

Bland de som **faktiskt kommer** den dagen:

- Har du STHLM-poäng: rang efter de poängen
- Har du DUPR doubles: rang efter DUPR
- Båda: blanda rangerna
- Bara DUPR (ny): bara DUPR-rang
- STHLM men ingen DUPR: DUPR-rangen räknas som sist i gruppen, och viktas in som vanligt
- Ingenting: D2 om vi är 16, annars lägst i gruppen

```
w = min(söndagar, 4) / 4
seed = w × STHLM-rang + (1 − w) × DUPR-rang
```

0 söndagar = bara DUPR. 4+ söndagar = bara STHLM. Däremellan båda, med mer STHLM för varje extra söndag.

Lägre seed = högre upp. När vi är 16 fylls platserna under vinnaren med formeln ovan — utom de utan STHLM och utan DUPR, som alltid hamnar i Pool B.

## Exempel

**Nästa omgång, 8 spelare.** En grupp. Vinsterna räknas som 1. Vinnaren blir direktkvalificerad till nästa omgång. Saknar du både STHLM och DUPR står du lägst den dagen.

**Nästa omgång, 16 spelare.** Vinnaren från förra omgången är direktkvalificerad om de kommer. De andra seedas. Är vinnaren borta seedas platsen. Tvåan ärver den inte.

**Du vann RED D2 i dag.** Vinsterna räknas som 1 och läggs in i rankingen. Du är med i seedet nästa gång.
