# Spelare · söndag 29 nov

16 platser. Två pooler à 8.

Sorterat efter veckans seed (lägre = högre upp). Sthlm = rankingpoäng efter 22 nov.

## Lista

| #  | Spelare              | Sthlm | DUPR  | D-ID   | Seed  |
| --:| -------------------- | ----: | ----: | ------ | ----: |
| 1  | Fredrik Sidfalk      |    70 | 4.753 | DNLZNY | 1.75  |
| 2  | Peter Ericsson       |    64 | 4.109 | DWO2P4 | 2.00  |
| 3  | Robert Spång         |    59 | 4.371 | XGPQND | 3.00  |
| 4  | Suda Thoungsupon     |    55 | 4.796 | YXZRV4 | 3.50  |
| 5  | Daniel Gustafsson    |    58 | 4.450 | 4ZOE2M | 4.00  |
| 6  | Herman Schultz       |    56 | 4.282 | WXEPKQ | 5.00  |
| 7  | Niklas Sidfalk       |     - | 4.370 | EW46YO | 6.00  |
| 8  | Isabelle Eriksson    |    55 |     - | -      | 7.00  |
| 9  | Igor Wolf            |    54 | 4.448 | DNOZZX | 8.00  |
| 10 | Catharina Sjögren    |     — | 3.806 | XJL0XR | 9.00  |
| 11 | Andreas Hedström     |    38 | 3.754 | 0QNOWG | 10.00 |
| 12 | Anders Eriksson      |    49 | 3.341 | 76LE99 | 10.25 |
| 13 | Erik Andersson       |    32 | 3.801 | X2VDE5 | 11.00 |
| 14 | Filip Tallhamn       |     - | 3.798 | JPN24J | 11.00 |
| 15 | Andre Attar          |     - | 3.687 | MPZN5V | 13.00 |
| 16 | Magnus Stjern        |     - |     - | -      | -     |

RED D1 = #1–8. RED D2 = #9–16. Magnus saknar STHLM och DUPR → D2.

## Veckans seed

Ligan ljuger när någon spelat en söndag. DUPR ljuger när den är gammal eller saknas. Använd **ligan när den har data, DUPR bara som utfyllnad**.

Vikt på ligan efter hur många söndagar de spelat **hos oss**:

```
vikt = min(söndagar, 4) / 4
```

| Söndagar | Ligan | DUPR |
| --.----: | ----: | ---: |
| 0        | 0%    | 100% |
| 1        | 25%   | 75%  |
| 2        | 50%   | 50%  |
| 3        | 75%   | 25%  |
| 4+       | 100%  | 0%   |

Sedan rankas **bara de som kommer den här söndagen** (1–16), inte hela hösttabellen.

- Har de ligapoäng: rang 1 = högst Sthlm-poäng i fältet
- Har de DUPR doubles: rang 1 = högst DUPR i fältet
- Båda: `seed = vikt × sthlm-rang + (1 − vikt) × dupr-rang`
- Bara ligan (4+ söndagar): Sthlm-rang
- Bara DUPR (nya): DUPR-rang mot de andra som har DUPR
- Ingen av dem: D2 om vi är 16, annars lägst i D1
- Lika seed: högst Sthlm-poäng, sedan högst DUPR

RED D1 = de 8 lägsta seed-talen. RED D2 = resten. Ingen STHLM och ingen DUPR går alltid till D2.

## Så betedde sig formeln

Fredrik (1 söndag, DUPR 4.753) blir **etta** — 25 % liga (rang 1) + 75 % DUPR (rang 2). En kväll + hög DUPR räcker fortfarande till A.

Suda (2 söndagar) går upp till **fyra**. DUPR 4.796 är högst i fältet; 50/50 drar honom förbi Daniel och Herman.

Niklas (ingen liga, 4.370) landar **sjua** på bara DUPR — in i A som ny.

Peter, Robert, Daniel, Herman, Isabelle, Igor, Andreas, Erik: 4+ söndagar, så **bara Sthlm**. DUPR påverkar dem inte.

Catharina (3.806, ingen liga) hamnar **tia**, strax under Igor. Filip likaså i B.

Andre Attar (3.687, ingen liga) blir **15:e** — bara DUPR, rang 13 i fältet. Magnus saknar båda → **RED D2**.
