# Aurora Mirrors

Guide starlight across mirrors, prisms, frost filters, and aurora portals to light every lantern and illuminate the Christmas tree.

**[Play on GitHub Pages](https://highestop.github.io/aurora-mirrors/)** · **[Play on Okou Site](https://aurora-mirrors-solstice.okou.app/)**

![Aurora Mirrors title screen](./docs/home.webp)

## Highlights

- **8 progressively harder puzzles (`D1 Easy` → `D5 Master`)**: scales smoothly from a 5×6 warm-up to a timed 7×7 finale, with every puzzle mathematically verified by an exhaustive BFS solver to have a unique optimal solution.
- **Zero-cost inspection & fair timing**: hover or tap any non-mirror tile to inspect its role and preview linked mirror groups or paired portals before spending a move. Timers and clear-time clocks only start on your first move.
- **Shareable PK battle record**: tracks clear status, stars, best moves (highlighting optimal solves), and fastest clear times per level, and exports a 2× retina PNG poster card or text summary for head-to-head challenges.
- **Bilingual UI (`中文` / `EN`) & responsive controls**: automatically follows browser language with an instant toggle, supporting mouse, touch, and full keyboard play on desktop and mobile.

## Optical Elements

| Element | Behavior |
| --- | --- |
| **Blue Mirror** | Rotates alone (`/` ↔ `\`) for 1 move. |
| **Purple / Rose Linked Mirrors** | All mirrors sharing the same color flip together for 1 move (hover to preview link lines). |
| **Diamond Splitter Prism** | Rotates like a mirror, splitting any incoming beam into **straight-through + 90° reflection**. |
| **Frost Filter** | Fixed snowflake lens that converts passing light into **Frost Cyan**. |
| **Aurora Portals** | Paired emerald rings that teleport light out the other portal in the same direction. |
| **Glacier Ice** | Solid crystal wall that blocks beams of any color. |
| **Gold & Frost Lanterns** | Gold lanterns require Gold light; Frost lanterns require Frost Cyan light. All must be lit simultaneously. |
| **Dual-Color Tree** | In dual-color puzzles, both a Gold beam and a Frost Cyan beam must reach the tree to win. |

## Screenshots

### 7×7 Master Finale (`Polar Singularity`)

![Polar Singularity 7x7 puzzle illuminated with dual Gold and Frost Cyan beams](./docs/gameplay-finale.webp)

### Level Selection & Shareable PK Record Card

| 8-Level Difficulty Curve (`D1`–`D5`) | Exportable PK Record PNG |
| --- | --- |
| ![Puzzle Select modal showing all 8 graded levels](./docs/puzzle-select.webp) | ![Exported Aurora Mirrors PK battle record card](./docs/pk-record.webp) |

## Puzzles

| # | ID | Name | Grid | Difficulty | Optimal / Limit | Timer | Key Mechanics |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `first-light` | First Light | 5×6 | `D1 Easy` | 2 / 5 | — | Single-mirror reflections |
| 2 | `crossed-paths` | Crossed Paths | 5×6 | `D2 Medium` | 5 / 8 | — | Self-crossing beam routing |
| 3 | `twin-mirrors` | Twin Mirrors | 5×6 | `D2 Medium` | 6 / 9 | — | Linked purple mirror pair |
| 4 | `glacier-warp` | Glacier Warp | 5×6 | `D3 Hard` | 6 / 8 | — | Glacier ice & aurora portals |
| 5 | `frost-split` | Frost Split | 6×6 | `D3 Hard` | 8 / 10 | — | Splitter prism, frost filter & dual colors |
| 6 | `aurora-nexus` | Aurora Nexus | 6×6 | `D4 Expert` | 8 / 10 | 90s | Dual-way portal, prism, frost filter & linked pair |
| 7 | `solstice-prism` | Solstice Prism | 6×7 | `D5 Master` | 10 / 12 | 120s | Purple triad, rose pair & double-sided shared mirror |
| 8 | `polar-singularity` | Polar Singularity | 7×7 | `D5 Master` | 11 / 13 | 150s | Dual triads, double-sided shared mirror & 7×7 board |

## Controls

- **Pointer / Touch**: Click or tap a mirror or prism to rotate (`/` ↔ `\`). Hover (desktop) or tap non-mirror tiles (mobile) to inspect mechanics at zero move cost.
- **Keyboard**: Arrow keys / `WASD` to move focus and inspect, `Space` or `Enter` to rotate, `R` to restart, `P` or `Esc` to pause.

## Puzzle Authoring & Verification

All level definitions live in `puzzles/puzzles.json` and compile into a content-hashed bundle inside `site/`:

```bash
npm run verify   # Exhaustive BFS solver + collision & mechanic ablation checks
npm run build    # Verifies puzzles and builds site/puzzles-<hash>.js
npm run check    # Verifies puzzles and confirms site/ bundle stamp is up to date
```

## Credits & Disclaimer

This game was developed with inspiration from [Aurora Lights: Mirror Puzzle](https://hendtgames.com/aurora-lights/) by Hendt Games. It is created strictly for personal entertainment and non-commercial use. If any content infringes on your rights, please open an [issue](https://github.com/highestop/aurora-mirrors/issues) for prompt removal.

## Feedback

Report a bug or suggest a puzzle idea in [Issues](https://github.com/highestop/aurora-mirrors/issues). Please use sample data only and leave out personal information. Pull requests are limited to collaborators.

## License

The code and puzzle definitions use the [MIT License](./LICENSE). Bundled subsetted web fonts ([Lilita One](https://fonts.google.com/specimen/Lilita+One), [Nunito](https://fonts.google.com/specimen/Nunito), [Noto Sans SC](https://github.com/notofonts/noto-cjk), and [ZCOOL KuaiLe](https://fonts.google.com/specimen/ZCOOL+KuaiLe)) remain under the [SIL Open Font License 1.1](https://openfontlicense.org/).
