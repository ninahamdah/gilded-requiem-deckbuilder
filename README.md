# gilded-requiem-deckbuilder

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/ninahamdah/gilded-requiem-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/ninahamdah/gilded-requiem-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**BELL OF THE SEVEN ACTS — 7 Acts · 44 Cards · 13 Relics**

A gilded opera roguelike deckbuilder for make.fun's "Make the best
roguelike deckbuilder game" bounty. You are the diva of a sunken opera
house: cross 7 acts to dawn, draft from 44 cards, carry 13 relics, and
face the Dawn Conductor in the final requiem.

- Frame 1 is a live crisis: 31 incoming, 18 HP, REQUIEM BELL 23×2 = 46 LETHAL
- Twist: ENCORE METER — fill a foe's encore lane to 4, it takes 6 a turn,
  and a full meter makes your next card deal double
- Velvet curtains, chandelier, filigree frame, audience pit — luxury dense
- Foes show intents (including LETHAL), HP bars, Vulnerable and Weak
- Encore energy orb, draw/discard/exhaust piles, relic strip, act map
- Elites, intermissions, a gilded vault, card rewards after every act

## Play

```sh
node serve.ts
# then open http://localhost:8080
```

Click a card, then a foe. Keys 1–5 select, Space plays, Enter ends the turn.
Plain static files, no build step, no network requests. `main.ts` hands the
game in: it copies `game/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the vendored make.fun library.

## License

MIT — see LICENSE.
