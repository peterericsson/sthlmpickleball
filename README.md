# STHLM PICKLEBALL

Ranking, seed och underlag för söndagsspel i Stockholm.

| Mapp | Vad |
| --- | --- |
| [docs](docs/) | Regler, ranking, spelare, Messenger-mall, logotyper |
| [data/sundays](data/sundays/) | Poolresultat, en fil per söndag |
| [data/players.json](data/players.json) | Spelartabellen: DUPR-id och nuvarande DUPR |
| [apps/web](apps/web/) | Sajten |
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
