// Exhaustive BFS verifier for puzzles/puzzles.json.
// Ensures unique IDs, valid bounds, zero cell collisions, exact optimal move counts,
// 3-star attainability, and strict necessity of special mechanics (prism, filter, portal).
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const DX = [1, 0, -1, 0];
const DY = [0, 1, 0, -1];

export function tracePuzzle(p, state) {
  const W = p.cols, H = p.rows;
  const sx = p.start, sy = H - 1;
  const [gx, gy] = p.goal;
  const blocks = new Set((p.blocks || []).map(([x, y]) => `${x},${y}`));
  const filters = new Set((p.filters || []).map(([x, y]) => `${x},${y}`));
  const portals = new Map();
  for (const [a, b] of p.portals || []) {
    portals.set(`${a[0]},${a[1]}`, b);
    portals.set(`${b[0]},${b[1]}`, a);
  }
  const lamps = new Map();
  p.lamps.forEach((lp, i) => lamps.set(`${lp[0]},${lp[1]}`, { i, col: lp.length > 2 ? lp[2] : -1 }));
  const mirrors = new Map();
  p.mirrors.forEach((m, i) => mirrors.set(`${m[0]},${m[1]}`, { diag: state[i], prism: Boolean(m[4]) }));

  const seen = new Set();
  const lit = new Set();
  const goalCols = new Set();
  const queue = [[sx, sy, 3, 0]];
  let head = 0;

  while (head < queue.length) {
    const [x, y, dir, col] = queue[head++];
    const key = `${x},${y},${dir},${col}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const nx = x + DX[dir], ny = y + DY[dir];
    if (nx < 0 || nx >= W || ny < 0 || ny >= H) continue;
    const nk = `${nx},${ny}`;
    if (blocks.has(nk)) continue;
    if (nx === gx && ny === gy) { goalCols.add(col); continue; }
    if (nx === sx && ny === sy) continue;
    const lp = lamps.get(nk);
    if (lp && (lp.col === -1 || lp.col === col)) lit.add(lp.i);
    const ncol = filters.has(nk) ? 1 : col;
    const pOut = portals.get(nk);
    if (pOut) { queue.push([pOut[0], pOut[1], dir, ncol]); continue; }
    const hit = mirrors.get(nk);
    if (hit) {
      const rd = hit.diag ? dir ^ 1 : 3 - dir;
      queue.push([nx, ny, rd, ncol]);
      if (hit.prism) queue.push([nx, ny, dir, ncol]);
    } else {
      queue.push([nx, ny, dir, ncol]);
    }
  }
  const goalOk = p.dualGoal ? (goalCols.has(0) && goalCols.has(1)) : goalCols.size > 0;
  return { pass: goalOk && lit.size === p.lamps.length, lit: lit.size };
}

function buildActions(mirrors) {
  const groups = new Map();
  const actions = [];
  mirrors.forEach((m, i) => {
    const g = m[3] || 0;
    if (!g) actions.push([i]);
    else {
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(i);
    }
  });
  for (const g of [...groups.keys()].sort((a, b) => a - b)) actions.push(groups.get(g));
  return actions;
}

function solveBFS(p, actions) {
  const n = p.mirrors.length;
  const initMask = p.mirrors.reduce((acc, m, i) => acc | ((m[2] ? 1 : 0) << i), 0);
  const actionMasks = actions.map((grp) => grp.reduce((acc, i) => acc | (1 << i), 0));
  const stateOf = (mask) => Array.from({ length: n }, (_, i) => (mask >> i) & 1);

  if (tracePuzzle(p, stateOf(initMask)).pass) return { opt: 0, count: 1 };

  const dist = new Map([[initMask, 0]]);
  const queue = [initMask];
  let head = 0;
  let opt = null;
  let count = 0;

  while (head < queue.length) {
    const mask = queue[head++];
    const d = dist.get(mask);
    if (opt !== null && d >= opt) continue;
    for (const am of actionMasks) {
      const next = mask ^ am;
      const nd = d + 1;
      if (dist.has(next)) continue;
      dist.set(next, nd);
      if (tracePuzzle(p, stateOf(next)).pass) {
        if (opt === null) opt = nd;
        if (nd === opt) count += 1;
      } else if (opt === null || nd < opt) {
        queue.push(next);
      }
    }
  }
  return { opt, count };
}

export async function verifyAllPuzzles(puzzlesPath = path.join(root, "puzzles/puzzles.json")) {
  const puzzles = JSON.parse(await readFile(puzzlesPath, "utf8"));
  if (!Array.isArray(puzzles) || !puzzles.length) throw new Error("puzzles.json must be a non-empty array");

  const ids = new Set();
  for (const [idx, p] of puzzles.entries()) {
    if (!p.id || ids.has(p.id)) throw new Error(`Duplicate or missing puzzle id at index ${idx}`);
    ids.add(p.id);
    if (!(p.difficulty >= 1 && p.difficulty <= 5)) throw new Error(`${p.id}: difficulty must be 1..5`);
    if (!p.name?.zh || !p.name?.en) throw new Error(`${p.id}: missing bilingual name`);

    // Check coordinates and collisions
    const occupied = new Set();
    const claim = (x, y, what) => {
      if (x < 0 || x >= p.cols || y < 0 || y >= p.rows) throw new Error(`${p.id}: ${what} (${x},${y}) out of bounds`);
      const k = `${x},${y}`;
      if (occupied.has(k)) throw new Error(`${p.id}: cell collision at (${x},${y}) for ${what}`);
      occupied.add(k);
    };
    claim(p.start, p.rows - 1, "start");
    claim(p.goal[0], p.goal[1], "goal");
    for (const [x, y] of p.blocks || []) claim(x, y, "block");
    for (const [x, y] of p.filters || []) claim(x, y, "filter");
    for (const [a, b] of p.portals || []) { claim(a[0], a[1], "portalA"); claim(b[0], b[1], "portalB"); }
    for (const lp of p.lamps) claim(lp[0], lp[1], "lamp");
    for (const m of p.mirrors) claim(m[0], m[1], "mirror");

    const actions = buildActions(p.mirrors);
    const res = solveBFS(p, actions);
    if (res.opt === null) throw new Error(`${p.id}: UNSOLVABLE`);
    if (res.opt === 0) throw new Error(`${p.id}: already solved at turn 0`);
    if (p.optimalMoves !== res.opt) {
      throw new Error(`${p.id}: declared optimalMoves=${p.optimalMoves} does not match BFS opt=${res.opt}`);
    }
    if (p.limit < res.opt + 2) {
      throw new Error(`${p.id}: limit=${p.limit} < optimal+2 (${res.opt + 2}), 3 stars unattainable`);
    }

    // Mechanic ablation checks
    if (p.mirrors.some((m) => m[4])) {
      const noPrism = { ...p, mirrors: p.mirrors.map((m) => (m.length > 4 ? [...m.slice(0, 4), 0] : m)) };
      if (solveBFS(noPrism, actions).opt !== null) throw new Error(`${p.id}: solvable without prism!`);
    }
    if ((p.filters || []).length) {
      if (solveBFS({ ...p, filters: [] }, actions).opt !== null) throw new Error(`${p.id}: solvable without filter!`);
    }
    if ((p.portals || []).length) {
      if (solveBFS({ ...p, portals: [] }, actions).opt !== null) throw new Error(`${p.id}: solvable without portal!`);
    }

    console.log(
      `✓ #${idx + 1} ${p.id.padEnd(18)} ${p.cols}x${p.rows}  D${p.difficulty}  opt=${String(res.opt).padStart(2)} (unique:${res.count})  limit=${String(p.limit).padStart(2)}  timer=${p.timeLimit || "-"}`,
    );
  }
  return puzzles;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await verifyAllPuzzles();
}
