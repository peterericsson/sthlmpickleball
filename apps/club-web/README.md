# STHLM Pickleball Club – klubbwebb

Ny React-app som visar STHLM Pickleball Clubs sida från Casper Play: klubbhem, evenemang, spelsida med tabeller/slutspel och en fullskärmssida för TV.

## Lokalt

Kör Casper Play lokalt på `http://localhost:4000` med en publicerad klubbpost (se `seed:public-club` i casper-play-repot).

```bash
docker compose up club-web
```

Öppna:

- Klubbhem: http://localhost:5175/?key=sthlm-local-dev-token
- Evenemang: http://localhost:5175/events?key=sthlm-local-dev-token
- Spel: klicka vidare från evenemanget
- TV: `TV-läge` på spelsidan, eller `/tv/<sessionId>?key=...`

Miljövariabler:

- `VITE_CASPER_API_URL` – bas-URL till Casper Play API (standard `https://api.casperplay.app` i build, `http://localhost:4000` i dev)
- `VITE_CASPER_PUBLISH_TOKEN` – publish-token för klubbwebben (stage: `sthlm-stage-dev-token`)
- `VITE_CLUB_SLUG` – standard `sthlm-pickleball-club`

## Bygg för stage

```bash
npm run build:app -w @sthlm/club-web
```

Bygger för sökvägen `/sthlm-pickleball-club/`. Publicera med:

```bash
scripts/deploy-club-web.sh
```

Publiceras på https://pickleplay.se/sthlm-pickleball-club/. Den gamla statiska klubbwebben ligger kvar på https://pickleplay.se/sthlm-pickleball-club/legacy/.
