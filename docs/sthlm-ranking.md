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
- **16 spelare:** två grupper. **RED D1** och **RED D2**. Alla spelar, 8 + 8, 7 rundor. Bara vinster i D1-poolen räknas som 1,25.
- Stockholm räknas mer ju fler söndagar du spelat hos oss. Är du ny räknas DUPR mer.

## Två listor

| Lista | Vad den är |
| --- | --- |
| **Ranking** | Höstlistan, och alla söndagar efter det. Den här plus DUPR seedar. |
| **RED D1** | Tre namn. Ingen poäng. Medaljörerna i senaste D1-poolen är garanterade nästa gång, om de kommer. |

Du kan stå på båda. Rankingpoängen finns bara på den första listan.

En vinst i D1-poolen, när ni är 16, räknas som **1,25**. Allt annat räknas som 1: D2-poolen, och en söndag med 4, 8 eller 12. Förlust räknas som 1. En 4–3 i D1-poolen väger då ungefär som en 5–2 en vanlig söndag. Ingenting tas bort.

## När vi är 16

8 platser i RED D1-poolen.

1. **3 garanterade** — medaljörerna från förra D1-poolen, om de kommer. Platsen följer inte med nedåt. Är trean borta ärver fyran den inte.
2. **5 övriga** — seed med ranking och DUPR, bland alla andra som kommer.

Efter en 16-söndag är medaljörerna i D1-poolen de som är garanterade nästa gång det blir en D1-pool. En söndag utan D1-pool byter inte ut dem.

Ingen STHLM och ingen DUPR går alltid till **RED D2**.

Spelar ni 4, 8 eller 12 är det en grupp. Vinsterna räknas som 1. Det blir ingen ny medaljörlista. Fredrik S, Peter E och Suda T är kvar tills nästa söndag med en D1-pool.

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
- Ingenting: D2 om vi är 16, annars lägst i gruppen

```
w = min(söndagar, 4) / 4
seed = w × STHLM-rang + (1 − w) × DUPR-rang
```

0 söndagar = bara DUPR. 4+ söndagar = bara STHLM. Däremellan båda, med mer STHLM för varje extra söndag.

Lägre seed = högre upp. När vi är 16 fylls platserna under medaljörerna med formeln ovan — utom de utan STHLM och utan DUPR, som alltid hamnar i D2.

## Exempel

**Nästa söndag, 8 spelare.** En grupp. Vinsterna räknas som 1. Medaljörerna från D1-poolen rörs inte. Saknar du både STHLM och DUPR står du lägst den dagen.

**Nästa söndag, 16 spelare.** Fredrik S, Peter E och Suda T är garanterade om de kommer. Niklas S var fyra och seedas med de andra. Är Suda borta seedas hennes plats. Niklas ärver den inte.

**Du vann RED D2 i dag.** Vinsterna räknas som 1 och läggs in i rankingen. Du är med i seedet nästa gång.
