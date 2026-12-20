import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { TEYVAT_TILES } from "@/lib/solsticeEngine";
import { createTeyvatTileLayer, loadBlackTiles, loadLeaflet } from "@/lib/teyvatTileLayer";
import { prefersReducedMotion } from "@/lib/motion";

const RouteMap = forwardRef(function RouteMap(
  { fullPoints, visiblePoints, mode, crossings, regionChips, startPoint = 1, fitKey, onZoomChange },
  ref,
) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const leafletRef = useRef(null);
  const routeLayerRef = useRef(null);
  const tracerLayerRef = useRef(null);
  const visibleRef = useRef(visiblePoints);
  visibleRef.current = visiblePoints;

  const [mapReady, setMapReady] = useState(false);

  const resetView = useCallback(() => {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!map || !L) return;
    map.invalidateSize({ animate: false });
    map.fitBounds(L.latLngBounds(TEYVAT_TILES.allTeyvatBounds), {
      padding: [18, 18],
      animate: true,
      duration: 0.5,
    });
  }, []);

  const fitRoute = useCallback(() => {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!map || !L) return;
    map.invalidateSize({ animate: false });
    const pts = visibleRef.current;
    if (!pts || !pts.length) {
      map.fitBounds(L.latLngBounds(TEYVAT_TILES.allTeyvatBounds), {
        padding: [18, 18],
        animate: true,
        duration: 0.5,
      });
      return;
    }
    map.fitBounds(L.latLngBounds(pts.map((p) => p.latLng)), {
      padding: [46, 46],
      maxZoom: 13.75,
      animate: true,
      duration: 0.45,
    });
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      fitRoute,
      resetView,
      zoomIn: () => mapRef.current?.zoomIn(),
      zoomOut: () => mapRef.current?.zoomOut(),
    }),
    [fitRoute, resetView],
  );

  // Initialize SSR-safe real-time Leaflet HD tile map
  useEffect(() => {
    let cancelled = false;
    let mapInstance = null;
    let ro = null;

    Promise.all([loadLeaflet(), loadBlackTiles()]).then(([L, blackTiles]) => {
      if (cancelled || !containerRef.current) return;
      if (containerRef.current._leaflet_id) {
        containerRef.current._leaflet_id = null;
      }

      leafletRef.current = L;
      mapInstance = L.map(containerRef.current, {
        minZoom: TEYVAT_TILES.minZoom,
        maxZoom: TEYVAT_TILES.maxZoom,
        zoomSnap: 0.25,
        zoomDelta: 0.5,
        zoomControl: false,
        attributionControl: false,
        boxZoom: false,
        maxBounds: L.latLngBounds(TEYVAT_TILES.maxBounds),
        maxBoundsViscosity: 0.75,
      });

      mapRef.current = mapInstance;
      createTeyvatTileLayer(L, blackTiles).addTo(mapInstance);
      routeLayerRef.current = L.layerGroup().addTo(mapInstance);
      tracerLayerRef.current = L.layerGroup().addTo(mapInstance);

      const syncZoom = () => onZoomChange?.(mapInstance.getZoom());
      mapInstance.on("zoom zoomend", syncZoom);

      // Set initial view immediately before first tile fetch
      const pts = visibleRef.current;
      if (pts && pts.length) {
        mapInstance.fitBounds(L.latLngBounds(pts.map((p) => p.latLng)), {
          padding: [46, 46],
          maxZoom: 13.75,
          animate: false,
        });
      } else {
        mapInstance.fitBounds(L.latLngBounds(TEYVAT_TILES.allTeyvatBounds), {
          padding: [18, 18],
          animate: false,
        });
      }
      syncZoom();

      if (typeof ResizeObserver !== "undefined") {
        ro = new ResizeObserver(() => {
          mapInstance?.invalidateSize({ animate: false });
        });
        ro.observe(containerRef.current);
      }

      setMapReady(true);
    });

    return () => {
      cancelled = true;
      ro?.disconnect();
      if (mapInstance) {
        mapInstance.remove();
      }
      mapRef.current = null;
      routeLayerRef.current = null;
      tracerLayerRef.current = null;
      setMapReady(false);
    };
  }, [onZoomChange]);

  // Refit route when mode or enabled regions change
  useEffect(() => {
    if (!mapReady) return;
    fitRoute();
  }, [fitKey, mapReady, fitRoute]);

  // Render route polyline, overlap halos, and interactive markers on Leaflet
  useEffect(() => {
    if (!mapReady) return;
    const L = leafletRef.current;
    const layer = routeLayerRef.current;
    if (!L || !layer) return;

    layer.clearLayers();
    const raw = mode === "raw";

    if (visiblePoints.length > 1) {
      L.polyline(
        visiblePoints.map((p) => p.latLng),
        {
          color: raw ? "rgba(239,68,84,0.92)" : "rgba(245,207,139,0.92)",
          weight: raw ? 2 : 2.5,
          dashArray: raw ? "6 5" : null,
          lineCap: "round",
          lineJoin: "round",
          interactive: false,
        },
      ).addTo(layer);
    }

    if (raw) {
      for (const point of fullPoints) {
        if (!point.isOverlap) continue;
        L.circleMarker(point.latLng, {
          radius: 11,
          color: "rgba(248,113,113,0.92)",
          weight: 1.5,
          fillColor: "rgba(248,113,113,0.22)",
          fillOpacity: 1,
          interactive: false,
        }).addTo(layer);
      }
    }

    for (const point of fullPoints) {
      const skipped = point.index < startPoint;
      const isStart = point.index === startPoint;
      const marker = L.circleMarker(point.latLng, {
        radius: isStart ? 6.5 : 5,
        color: isStart ? "#ffffff" : "#0b0910",
        weight: isStart ? 2 : 1.5,
        fillColor: point.color,
        fillOpacity: skipped ? 0.28 : 1,
        opacity: skipped ? 0.35 : 1,
      });
      const overlapNote = point.isOverlap ? " · &lt;2.5m overlap" : "";
      marker.bindTooltip(
        `<span style="color:#e4be78">#${point.index}${overlapNote}</span><br/>${point.region || "Teyvat"} · ${point.label}`,
        {
          className: "sol-map-tooltip",
          direction: "top",
          offset: [0, -6],
        },
      );
      marker.addTo(layer);
    }
  }, [fullPoints, visiblePoints, mode, startPoint, mapReady]);

  // Animate tracer dot along visiblePoints (respects reduced motion)
  const routeKey = `${mode}:${visiblePoints.map((p) => p.index).join("-")}`;
  useEffect(() => {
    if (!mapReady) return undefined;
    const L = leafletRef.current;
    const layer = tracerLayerRef.current;
    if (!L || !layer) return undefined;

    layer.clearLayers();
    if (visiblePoints.length < 2) return undefined;

    const raw = mode === "raw";
    const tracer = L.circleMarker(visiblePoints[0].latLng, {
      radius: 5.5,
      color: "#ffffff",
      weight: 1.5,
      fillColor: raw ? "#ef4454" : "#f59e0b",
      fillOpacity: 1,
      interactive: false,
    }).addTo(layer);

    if (prefersReducedMotion()) return () => layer.clearLayers();

    const cumulative = [0];
    for (let i = 1; i < visiblePoints.length; i += 1) {
      const a = visiblePoints[i - 1].latLng;
      const b = visiblePoints[i].latLng;
      cumulative.push(cumulative[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
    }
    const total = cumulative[cumulative.length - 1] || 1;
    let frame = 0;
    const started = performance.now();

    const step = (now) => {
      const progress = ((now - started) / 9000) % 1;
      const target = progress * total;
      let i = 1;
      while (i < cumulative.length - 1 && cumulative[i] < target) i += 1;
      const from = visiblePoints[i - 1].latLng;
      const to = (visiblePoints[i] || visiblePoints[i - 1]).latLng;
      const span = cumulative[i] - cumulative[i - 1] || 1;
      const ratio = Math.min(1, Math.max(0, (target - cumulative[i - 1]) / span));
      tracer.setLatLng([
        from[0] + (to[0] - from[0]) * ratio,
        from[1] + (to[1] - from[1]) * ratio,
      ]);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      layer.clearLayers();
    };
  }, [routeKey, mode, visiblePoints, mapReady]);

  const raw = mode === "raw";
  const activeChips = regionChips.filter((c) => !c.excluded);
  const regionLabel = activeChips.length ? activeChips.map((c) => c.label).join(" · ") : "No regions active";

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-black">
      <div
        ref={containerRef}
        className="sol-leaflet-map h-full w-full"
        aria-label="Interactive Teyvat HD Tile Map"
      />

      <div className="pointer-events-none absolute left-3 top-3 z-[500] flex flex-col gap-1">
        <span
          className={`w-fit rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] backdrop-blur ${
            raw
              ? "border-sol-crimson/40 bg-black/70 text-sol-crimson"
              : "border-sol-gold/40 bg-black/70 text-sol-gold"
          }`}
        >
          {raw ? "Raw pack order" : `Smoothed · ${crossings} crossings`}
        </span>
        <span className="w-fit rounded-full border border-white/10 bg-black/65 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-sol-mist backdrop-blur">
          {regionLabel}
        </span>
      </div>

      {visiblePoints.length === 0 && (
        <div className="absolute inset-0 z-[500] flex flex-col items-center justify-center gap-1 bg-[#0b0910]/75 text-center">
          <p className="text-[12px] text-sol-ink/85">No regions included.</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-sol-mist">
            Enable Snezhnaya or Novokitezhgrad to plot the route
          </p>
        </div>
      )}

      <div className="pointer-events-none absolute bottom-2 right-3 z-[500] flex items-center gap-3 rounded-full border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-sol-mist/90 backdrop-blur">
        {regionChips.map((chip) => (
          <span key={chip.id} className={`flex items-center gap-1 ${chip.excluded ? "opacity-40" : ""}`}>
            <i className="h-1.5 w-1.5 rounded-full" style={{ background: chip.color }} />
            {chip.label}
          </span>
        ))}
      </div>

      <span className="pointer-events-none absolute bottom-2 left-3 z-[500] rounded-full border border-white/10 bg-black/70 px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-sol-mist/85 backdrop-blur">
        Scroll to zoom · Drag to pan
      </span>
    </div>
  );
});

export default RouteMap;
