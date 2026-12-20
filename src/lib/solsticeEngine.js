// 1:1 port of Solstice desktop map projection & route calculation pipeline.
// Reference: src/lib/plan.js, src/renderer/app.js, data/seed.json (mapMeta).

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/?$/, "/");

export const MAP_META = {
  image: `${BASE}assets/teyvat-map.jpg`,
  width: 1800,
  height: 1582,
  baseW: 400,
  baseH: Math.round(400 * (1582 / 1800)), // 352
  minMapX: -16275.18,
  maxMapX: 5872.9,
  minMapY: -11778,
  maxMapY: 7688.8,
  regionBoxes: {
    Mondstadt: { minX: -473.4, maxX: 2669.3, minY: -4110.5, maxY: -391.9, cx: 819.4, cy: -2190.1 },
    Liyue: { minX: -2899.7, maxX: 1196.3, minY: -2749.8, maxY: 1044.2, cx: -1110.3, cy: -860.6 },
    Inazuma: { minX: 361.9, maxX: 4937.5, minY: 1752.9, maxY: 6775.2, cx: 3221.3, cy: 3803.5 },
    Sumeru: { minX: -6989.3, maxX: -1866.7, minY: -1539, maxY: 3411.6, cx: -4722.4, cy: 1058.3 },
    Fontaine: { minX: -5320.3, maxX: -2663.2, minY: -5169.6, maxY: -1077.3, cx: -4203.3, cy: -3462.8 },
    Natlan: { minX: -15375.2, maxX: -7234.5, minY: -1859.7, maxY: 3888.9, cx: -9593.8, cy: 1568 },
    "Nod-Krai": { minX: -11233.8, maxX: -8378.3, minY: -6435.1, maxY: -1294.3, cx: -9671.3, cy: -3246.2 },
    Snezhnaya: { minX: -8821, maxX: -5383, minY: -10515.7, maxY: -7027.3, cx: -7057.8, cy: -8770.3 },
    Novokitezhgrad: { minX: -4794.9, maxX: -1998.8, minY: -10878, maxY: -8732.1, cx: -3785, cy: -9607.1 },
  },
};

export const GROUP_COLORS = ["#ef4454", "#f59e0b", "#34d399", "#38bdf8", "#c084fc", "#fb7185"];

export const CANONICAL_REGIONS = [
  "Snezhnaya",
  "Novokitezhgrad",
  "Nod-Krai",
  "Natlan",
  "Fontaine",
  "Sumeru",
  "Inazuma",
  "Liyue",
  "Mondstadt",
];

export const REGION_COLORS = {
  Snezhnaya: "#ef4454",
  Novokitezhgrad: "#f59e0b",
  "Nod-Krai": "#38bdf8",
  Natlan: "#fb7185",
  Fontaine: "#60a5fa",
  Sumeru: "#34d399",
  Inazuma: "#c084fc",
  Liyue: "#fbbf24",
  Mondstadt: "#5eead4",
};

// Multi-resolution Teyvat HD Tile Pyramid (Zoom 10..15 native 256x256 tiles)
export const TEYVAT_TILES = {
  tileUrl: "https://game-cdn.appsample.com/gim/map-teyvat/v72-rc1/{z}/tile-{x}_{y}.jpg",
  blackTilesUrl: "https://game-cdn.appsample.com/gim/map-teyvat/v72-rc1/black-tile.json",
  blackPx: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  tileBounds: {
    10: { minX: -2, maxX: 1, minY: -2, maxY: 2 },
    11: { minX: -4, maxX: 3, minY: -4, maxY: 5 },
    12: { minX: -8, maxX: 7, minY: -8, maxY: 11 },
    13: { minX: -16, maxX: 15, minY: -16, maxY: 22 },
    14: { minX: -32, maxX: 31, minY: -32, maxY: 43 },
    15: { minX: -64, maxX: 63, minY: -64, maxY: 86 },
  },
  allTeyvatBounds: [
    [-0.46, -0.58],
    [0.95, 0.68],
  ],
  maxBounds: [
    [-1.25, -1.5],
    [1.75, 1.5],
  ],
  minZoom: 8.5,
  maxZoom: 16,
  minNativeZoom: 10,
  maxNativeZoom: 15,
};

// Exact calibrated Solstice world (x, z) -> Leaflet [lat, lng] on Appsample v7.2 tile pyramid
export function worldToLatLng(p) {
  const mx = -p.z;
  const my = -p.x;
  const inazumaShiftX = mx > 360 && my > 1750 ? -139.6 : 0;
  const gx = 0.05971334 * mx + 131404.6 + inazumaShiftX;
  const gy = 0.05922996 * my + 131056.7;
  const lng = (gx / 262144 - 0.5) * 360;
  const mercY = (0.5 - gy / 262144) * 2 * Math.PI;
  const lat = ((2 * Math.atan(Math.exp(mercY)) - Math.PI / 2) * 180) / Math.PI;
  return [lat, lng];
}

// Exact Solstice world-to-map projection (note axis swap and negation: -z -> X, -x -> Y)
export function projectPoint(p, meta = MAP_META) {
  const spanX = meta.maxMapX - meta.minMapX;
  const spanY = meta.maxMapY - meta.minMapY;
  const px = ((-p.z - meta.minMapX) / spanX) * meta.baseW;
  const py = ((-p.x - meta.minMapY) / spanY) * meta.baseH;
  return { px, py };
}

// Exact Solstice classifyPointRegion math from src/lib/plan.js
export function classifyPointRegion(p, regionBoxes = MAP_META.regionBoxes) {
  if (!regionBoxes || !p || typeof p.x !== "number" || typeof p.z !== "number") return null;
  const mx = -p.z;
  const my = -p.x;
  let best = null;
  let bestDist = Infinity;
  for (const [regName, box] of Object.entries(regionBoxes)) {
    const inside = mx >= box.minX && mx <= box.maxX && my >= box.minY && my <= box.maxY;
    const dx = mx - box.cx;
    const dy = my - box.cy;
    const d2 = dx * dx + dy * dy;
    const score = inside ? d2 * 0.25 : d2;
    if (score < bestDist) {
      bestDist = score;
      best = regName;
    }
  }
  return best;
}

// Exact Solstice 3D spatial-hash deduplication (< minDist meters in same sceneId)
export function dedupeNearPoints(points, minDist = 2.5) {
  if (!points || points.length <= 1 || minDist <= 0) {
    return { points: points ? points.slice() : [], overlapRemovedCount: 0, duplicateIndices: new Set() };
  }
  const d2Min = minDist * minDist;
  const cell = minDist;
  const grid = new Map();
  const out = [];
  const duplicateIndices = new Set();

  for (let idx = 0; idx < points.length; idx += 1) {
    const p = points[idx];
    const sid = Number(p.sceneId || 3);
    const cx = Math.floor(p.x / cell);
    const cy = Math.floor(p.y / cell);
    const cz = Math.floor(p.z / cell);
    let isDup = false;

    for (let ox = -1; ox <= 1 && !isDup; ox += 1) {
      for (let oy = -1; oy <= 1 && !isDup; oy += 1) {
        for (let oz = -1; oz <= 1 && !isDup; oz += 1) {
          const bucket = grid.get(`${sid}:${cx + ox},${cy + oy},${cz + oz}`);
          if (!bucket) continue;
          for (const q of bucket) {
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dz = p.z - q.z;
            if (dx * dx + dy * dy + dz * dz < d2Min) {
              isDup = true;
              break;
            }
          }
        }
      }
    }

    if (!isDup) {
      out.push(p);
      const k = `${sid}:${cx},${cy},${cz}`;
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(p);
    } else {
      duplicateIndices.add(idx);
    }
  }

  return {
    points: out,
    overlapRemovedCount: duplicateIndices.size,
    duplicateIndices,
  };
}

// Exact Solstice Greedy Nearest-Neighbor optimizer on (x, z)
export function optimizeWaypoints(points) {
  if (!points || points.length <= 2) return points ? points.slice() : [];
  const n = points.length;
  const used = new Uint8Array(n);
  const out = new Array(n);
  let cur = 0;
  used[0] = 1;
  out[0] = points[0];

  for (let step = 1; step < n; step += 1) {
    const cx = points[cur].x;
    const cz = points[cur].z;
    let bestIdx = -1;
    let bestD2 = Infinity;
    for (let i = 0; i < n; i += 1) {
      if (used[i]) continue;
      const dx = points[i].x - cx;
      const dz = points[i].z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestIdx = i;
      }
    }
    used[bestIdx] = 1;
    out[step] = points[bestIdx];
    cur = bestIdx;
  }

  return out;
}

// Lightweight 2-opt uncrossing pass on (x, z) for visualizer zero-crossing smoothed paths
export function twoOptUncross(points, maxPasses = 250) {
  if (!points || points.length <= 3 || points.length > 400) return points ? points.slice() : [];
  const out = points.slice();
  let improved = true;
  let pass = 0;

  while (improved && pass < maxPasses) {
    improved = false;
    pass += 1;
    for (let i = 0; i < out.length - 2; i += 1) {
      for (let j = i + 2; j < out.length - 1; j += 1) {
        const dBefore =
          Math.hypot(out[i + 1].x - out[i].x, out[i + 1].z - out[i].z) +
          Math.hypot(out[j + 1].x - out[j].x, out[j + 1].z - out[j].z);
        const dAfter =
          Math.hypot(out[j].x - out[i].x, out[j].z - out[i].z) +
          Math.hypot(out[j + 1].x - out[i + 1].x, out[j + 1].z - out[i + 1].z);
        if (dAfter + 1e-6 < dBefore) {
          let l = i + 1;
          let r = j;
          while (l < r) {
            const tmp = out[l];
            out[l] = out[r];
            out[r] = tmp;
            l += 1;
            r -= 1;
          }
          improved = true;
        }
      }
    }
  }

  return out;
}

export function computeDistanceMeters(points) {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
  }
  return total;
}

export function countSharpReversals(points) {
  let count = 0;
  for (let i = 2; i < points.length; i += 1) {
    const ax = points[i - 1].x - points[i - 2].x;
    const az = points[i - 1].z - points[i - 2].z;
    const bx = points[i].x - points[i - 1].x;
    const bz = points[i].z - points[i - 1].z;
    const denom = Math.hypot(ax, az) * Math.hypot(bx, bz) || 1;
    if ((ax * bx + az * bz) / denom <= -0.5) count += 1;
  }
  return count;
}

function side(ax, ay, bx, by, cx, cy) {
  const value = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  if (Math.abs(value) < 1e-12) return 0;
  return value > 0 ? 1 : -1;
}

function segmentsCross(a, b, c, d) {
  const d1 = side(c.px, c.py, d.px, d.py, a.px, a.py);
  const d2 = side(c.px, c.py, d.px, d.py, b.px, b.py);
  const d3 = side(a.px, a.py, b.px, b.py, c.px, c.py);
  const d4 = side(a.px, a.py, b.px, b.py, d.px, d.py);
  return d1 !== d2 && d3 !== d4 && d1 !== 0 && d2 !== 0 && d3 !== 0 && d4 !== 0;
}

export function countCrossings(points) {
  let count = 0;
  for (let i = 0; i < points.length - 1; i += 1) {
    for (let j = i + 2; j < points.length - 1; j += 1) {
      if (segmentsCross(points[i], points[i + 1], points[j], points[j + 1])) count += 1;
    }
  }
  return count;
}

// Exact Solstice resetView() transform
export function computeResetTransform(vw, vh, meta = MAP_META) {
  const w = vw || 380;
  const h = vh || 220;
  const zoom = Math.max(w / meta.baseW, h / meta.baseH);
  const panX = (w - meta.baseW * zoom) / 2;
  const panY = (h - meta.baseH * zoom) / 2;
  return { zoom, panX, panY };
}

// Exact Solstice fitRoute() auto-zoom & pan transform
export function computeFitTransform(coords, vw, vh, meta = MAP_META) {
  if (!coords || !coords.length) return computeResetTransform(vw, vh, meta);
  const w = vw || 380;
  const h = vh || 220;
  let minPx = Infinity;
  let maxPx = -Infinity;
  let minPy = Infinity;
  let maxPy = -Infinity;
  for (const c of coords) {
    if (c.px < minPx) minPx = c.px;
    if (c.px > maxPx) maxPx = c.px;
    if (c.py < minPy) minPy = c.py;
    if (c.py > maxPy) maxPy = c.py;
  }
  const bw = Math.max(24, maxPx - minPx);
  const bh = Math.max(24, maxPy - minPy);
  const zoom = Math.min(8, Math.max(0.85, Math.min((w * 0.78) / bw, (h * 0.78) / bh)));
  const panX = w / 2 - ((minPx + maxPx) / 2) * zoom;
  const panY = h / 2 - ((minPy + maxPy) / 2) * zoom;
  return { zoom, panX, panY };
}

// Expand ITEM_ROUTE_GROUPS[id] into flat tagged points matching Solstice plan.js smartMode
export function expandRouteGroups(groups, { smartMode = true } = {}) {
  if (!groups || !groups.length) return [];
  const activeGroups = smartMode || groups.length <= 1 ? groups : groups.slice(0, 1);
  const out = [];
  for (let gi = 0; gi < activeGroups.length; gi += 1) {
    const grp = activeGroups[gi];
    const color = GROUP_COLORS[gi % GROUP_COLORS.length];
    const sid = Number(grp.sceneId || 3);
    for (const tuple of grp.points || []) {
      const [x, y, z] = tuple;
      out.push({
        x,
        y,
        z,
        g: gi,
        label: grp.name,
        sceneId: sid,
        lockedRegion: grp.lockedRegion || null,
        color,
      });
    }
  }
  return out;
}

function buildRegionChips(points, excludedSet) {
  const counts = new Map();
  for (const p of points) {
    const reg = p.region || "Unknown";
    counts.set(reg, (counts.get(reg) || 0) + 1);
  }
  const ordered = [
    ...CANONICAL_REGIONS.filter((r) => counts.has(r)),
    ...[...counts.keys()].filter((r) => !CANONICAL_REGIONS.includes(r)).sort(),
  ];
  return ordered.map((reg) => ({
    id: reg,
    label: reg,
    count: counts.get(reg),
    color: REGION_COLORS[reg] || "#ef4454",
    excluded: excludedSet.has(reg),
  }));
}

// Exact 5-step Solstice route calculation pipeline
export function runSolsticePipeline(
  rawPoints,
  { excludedRegions = [], smoothRoute = true, dedupe = true, twoOpt = false, baselineTwoOpt = twoOpt, startFromPoint = 1 } = {},
) {
  const excludedSet = new Set(excludedRegions || []);

  // Step 1: Dynamic region classification & world-to-map projection
  const annotated = (rawPoints || []).map((p, rawIdx) => {
    const region = p.region || classifyPointRegion(p);
    const { px, py } = projectPoint(p);
    const latLng = worldToLatLng(p);
    return {
      ...p,
      rawIdx,
      sceneId: Number(p.sceneId || 3),
      region,
      px,
      py,
      latLng,
      color: p.color || REGION_COLORS[region] || GROUP_COLORS[(p.g || 0) % GROUP_COLORS.length],
    };
  });

  // Step 2: Dedupe full set solely to produce accurate region chip counts for the active mode
  const fullDedupe = dedupeNearPoints(annotated, 2.5);
  const chipSource = dedupe ? fullDedupe.points : annotated;
  const regionChips = buildRegionChips(chipSource, excludedSet);

  // Step 3: Filter excluded regions (or drop locked specialty route if its region is excluded)
  const filteredRaw = annotated.filter((p) => {
    if (p.lockedRegion && excludedSet.has(p.lockedRegion)) return false;
    if (p.region && excludedSet.has(p.region)) return false;
    return true;
  });

  // Step 4: 3D < 2.5m spatial-hash dedupe on filtered region points
  const { points: filteredDeduped, overlapRemovedCount, duplicateIndices } = dedupeNearPoints(filteredRaw, 2.5);
  const rawWithOverlaps = filteredRaw.map((p, i) => ({
    ...p,
    isOverlap: duplicateIndices.has(i),
  }));

  // Step 5: Smooth Route optimizer (Greedy NN, plus optional 2-opt uncrossing for visualizer)
  const activeBase = dedupe ? filteredDeduped.map((p) => ({ ...p, isOverlap: false })) : rawWithOverlaps;
  const orderedCore = smoothRoute
    ? twoOpt
      ? twoOptUncross(optimizeWaypoints(activeBase))
      : optimizeWaypoints(activeBase)
    : activeBase;

  const fullOrdered = orderedCore.map((p, idx) => ({
    ...p,
    index: idx + 1,
  }));

  // Step 6: Start from Point # trimming (runs AFTER smoothing, exact finalizePlan order)
  const clampedStart =
    fullOrdered.length > 0 ? Math.max(1, Math.min(fullOrdered.length, Math.floor(Number(startFromPoint) || 1))) : 1;
  const visiblePoints = fullOrdered.slice(clampedStart - 1);

  // Step 7: Live metrics computed from real world coordinates in meters
  const distance = Math.round(computeDistanceMeters(visiblePoints));
  const crossings = countCrossings(visiblePoints);
  const reversals = countSharpReversals(visiblePoints);

  // Dynamic % saved comparing smoothed+deduped active points vs raw active points
  const rawTrimIdx = filteredRaw.length > 0 ? Math.min(clampedStart - 1, filteredRaw.length - 1) : 0;
  const rawBaseline = filteredRaw.slice(rawTrimIdx);
  const smoothBaselineFull = baselineTwoOpt
    ? twoOptUncross(optimizeWaypoints(filteredDeduped))
    : optimizeWaypoints(filteredDeduped);
  const smoothTrimIdx = smoothBaselineFull.length > 0 ? Math.min(clampedStart - 1, smoothBaselineFull.length - 1) : 0;
  const smoothBaseline = smoothBaselineFull.slice(smoothTrimIdx);
  const rawDist = computeDistanceMeters(rawBaseline);
  const smoothedDist = computeDistanceMeters(smoothBaseline);
  const savedPercent = rawDist > 0 ? Math.max(0, Math.round((1 - smoothedDist / rawDist) * 100)) : 0;

  return {
    regionChips,
    fullOrdered,
    visiblePoints,
    startFromPoint: clampedStart,
    metrics: {
      distance,
      crossings,
      reversals,
      overlapRemovedCount,
      savedPercent,
      liveNodes: visiblePoints.length,
      fullNodes: fullOrdered.length,
      rawNodes: filteredRaw.length,
    },
  };
}
