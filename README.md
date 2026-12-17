# STHLM PICKLEBALL

Ranking, seed och underlag för söndagsspel i Stockholm.

| Mapp | Vad |
| --- | --- |
| [docs](docs/) | Ranking, föreningen och SvPF Nivå i Rydbo |
| [data/sundays](data/sundays/) | Poolresultat, en fil per söndag |
| [data/players.json](data/players.json) | Spelartabellen: DUPR-id och nuvarande DUPR |
| [apps/web](apps/web/) | Sajten |
| [apps/club-web](apps/club-web/) | Ny klubbwebb för STHLM Pickleball Club (Casper Play-data) |
| [packages/ranking](packages/ranking/) | Poängformeln |

## Sajt lokalt

Linux, Docker:

```bash
docker compose up --build
```

Öppna http://localhost:5173

## Sajt på pickleplay.se

Produktionsbygget ligger på https://pickleplay.se/sthlm/. Roten skickar vidare dit.

```bash
scripts/deploy-web.sh
```

Test av rankingen:

```bash
docker compose run --rm web npm test
```

## Klubbwebb lokalt

```bash
docker compose up club-web
```

Öppna http://localhost:5175/?key=sthlm-local-dev-token (kräver Casper Play lokalt på port 4000). Se [apps/club-web/README.md](apps/club-web/README.md).
