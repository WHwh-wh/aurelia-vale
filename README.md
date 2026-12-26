# Aurelia Vale — an open-world adventure

A complete, original open-world game that plays offline in a desktop browser
from static files. Built for the make.fun bounty **"Make the best open world
game"**.

![Village](screenshots/01-village-quest.png)

## Play

Open `game/index.html` in desktop Chrome. No server, no network requests —
the whole game (world generation, rendering, quests) is one self-contained
HTML file using Canvas 2D.

| Key | Action |
| --- | --- |
| WASD / arrow keys | Move |
| Shift | Sprint (stamina) |
| E | Talk / interact / complete quest |
| F | Mount / dismount your horse (3× speed) |
| M | World map |
| Mouse click | Set a waypoint |

## The world

Cross a 3400×2500 vale on foot or on horseback: **Emberbrook Village**,
**Sunpetal Windmill**, **Castle Aurelia**, **Frostpeak Shrine**, the
**Crystal Cave**, **Firefly Grove**, **Saltwharf Harbour** and
**Gullwing Lighthouse**, joined by winding roads through grassland, forest,
desert, lake, coast and snow. A golden dotted route leads to your quest
target in-world, on the minimap, and on the full world map.

## Story (4 quests + free roam)

1. **A Letter for the Keeper** — ride the coast road to the lighthouse.
2. **Crystals of the Deep Cave** — gather 5 glowing star-crystals.
3. **Blessing of Frostpeak** — light the summit shrine.
4. **The Festival of Lanterns** — return home before nightfall.
5. Then the vale is yours: free roam.

NPCs wander and chat, the day cycles through dawn, daytime, sunset and a
firefly-lit night, and coins/crystals/stamina track your progress.

## Layout

- `main.ts` — Node 22 entry point; copies `game/` + `screenshots/` to `out/`
  and writes `dossier.json` (via `vendor/makefun-game.ts` from the kit).
- `game/index.html` — the playable game.
- `screenshots/` — real renders of the game.
- `vendor/makefun-game.ts` — copied unchanged from the competition kit.

## License

MIT — see `LICENSE`.
