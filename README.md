# Aurora Mirrors

A browser-based optical reflection puzzle game built with HTML5 Canvas and Web Audio, featuring 8 progressively harder puzzles from Easy (`D1`) to Master (`D5`), plus a shareable PNG PK record card.

## Puzzles

| # | ID | Name | Grid | Difficulty | Optimal / Limit | Timer | Highlights |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `first-light` | First Light | 5×6 | D1 Easy | 2 / 5 | — | Single-mirror reflections |
| 2 | `crossed-paths` | Crossed Paths | 5×6 | D2 Medium | 5 / 8 | — | Self-crossing beam routing |
| 3 | `twin-mirrors` | Twin Mirrors | 5×6 | D2 Medium | 6 / 9 | — | Linked purple mirror pair |
| 4 | `glacier-warp` | Glacier Warp | 5×6 | D3 Hard | 6 / 8 | — | Glacier ice blocks & aurora portals |
| 5 | `frost-split` | Frost Split | 6×6 | D3 Hard | 8 / 10 | — | Splitter prism, frost filter & dual-color beams |
| 6 | `aurora-nexus` | Aurora Nexus | 6×6 | D4 Expert | 8 / 10 | 90s | Dual-way portal, prism, frost filter & linked pair |
| 7 | `solstice-prism` | Solstice Prism | 6×7 | D5 Master | 10 / 12 | 120s | Purple triad, rose pair & double-sided shared mirror |
| 8 | `polar-singularity` | Polar Singularity | 7×7 | D5 Master | 11 / 13 | 150s | Dual triads, double-sided shared mirror & 7×7 board |

## Adding or Editing Puzzles

Puzzle definitions live in `puzzles/puzzles.json`. After editing:

```bash
npm run verify   # Exhaustive BFS solver + collision & ablation checks
npm run build    # Regenerates content-hashed site/puzzles-<hash>.js
```

## Controls

- **Pointer / Touch**: Click or tap a mirror or prism to rotate it (`/` ↔ `\`). Hover or tap non-mirror tiles to inspect them for free; timers start on the first move.
- **Keyboard**: Arrow keys / `WASD` to move selection, `Space` or `Enter` to rotate, `R` to restart, `P` or `Esc` to pause.
