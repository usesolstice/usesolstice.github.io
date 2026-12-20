import { TEYVAT_TILES } from "./solsticeEngine";

let leafletPromise = null;
let blackTilesPromise = null;

export function loadLeaflet() {
  if (!leafletPromise) {
    leafletPromise = import("leaflet").then((mod) => mod.default || mod);
  }
  return leafletPromise;
}

export function loadBlackTiles() {
  if (!blackTilesPromise) {
    const manifest = fetch(TEYVAT_TILES.blackTilesUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const set = new Set();
        if (json && json.data && typeof json.data === "object") {
          for (const [z, list] of Object.entries(json.data)) {
            if (typeof list === "string") {
              for (const xy of list.split(",")) {
                if (xy) set.add(`${z}_${xy}`);
              }
            }
          }
        }
        return set;
      })
      .catch(() => new Set());

    blackTilesPromise = Promise.race([
      manifest,
      new Promise((resolve) => {
        window.setTimeout(() => resolve(new Set()), 1400);
      }),
    ]);
  }
  return blackTilesPromise;
}

export function createTeyvatTileLayer(L, blackTiles = new Set()) {
  const TeyvatV72Layer = L.TileLayer.extend({
    getTileUrl(coords) {
      const z = coords.z;
      const half = Math.pow(2, z - 1);
      const tx = coords.x - half;
      const ty = Math.pow(2, z) - 1 - coords.y - half;
      const tb = TEYVAT_TILES.tileBounds[z];
      if (tb && (tx < tb.minX || tx > tb.maxX || ty < tb.minY || ty > tb.maxY)) {
        return TEYVAT_TILES.blackPx;
      }
      if (blackTiles && blackTiles.has(`${z}_${tx}_${ty}`)) {
        return TEYVAT_TILES.blackPx;
      }
      return TEYVAT_TILES.tileUrl
        .replace("{z}", String(z))
        .replace("{x}", String(tx))
        .replace("{y}", String(ty));
    },
  });

  return new TeyvatV72Layer("", {
    tileSize: 256,
    minNativeZoom: TEYVAT_TILES.minNativeZoom,
    maxNativeZoom: TEYVAT_TILES.maxNativeZoom,
    minZoom: TEYVAT_TILES.minZoom,
    maxZoom: TEYVAT_TILES.maxZoom,
    noWrap: true,
    keepBuffer: 4,
    errorTileUrl: TEYVAT_TILES.blackPx,
  });
}
