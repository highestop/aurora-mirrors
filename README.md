# Aurora Mirrors

A browser-based optical reflection puzzle game built with HTML5 Canvas and Web Audio, featuring 3 classic 5×6 puzzles and a 4th timed 6×7 expert puzzle (**Solstice Prism**).

## Puzzles

| # | Name | Grid | Move Limit | Optimal Moves | Highlights |
| --- | --- | --- | --- | --- | --- |
| 1 | First Light | 5×6 | 5 | 2 | Single-mirror reflections |
| 2 | Crossed Paths | 5×6 | 8 | 5 | Self-crossing beam routing |
| 3 | Twin Mirrors | 5×6 | 9 | 6 | Linked purple mirror pair |
| 4 | Solstice Prism | 6×7 | 12 | 10 | Splitter prism, frost filter, dual-color beams & lanterns, portals, ice blocks, 2 linked mirror groups, 120s timer |

## Local Preview

Serve the `site/` directory with any static HTTP server:

```bash
python3 -m http.server 8000 --directory site
```

Then open `http://localhost:8000` in a browser.

## Controls

- **Pointer / Touch**: Click or tap a mirror or prism to rotate it (`/` ↔ `\`).
- **Keyboard**: Arrow keys / `WASD` to move selection, `Space` or `Enter` to rotate, `R` to restart, `P` or `Esc` to pause.
