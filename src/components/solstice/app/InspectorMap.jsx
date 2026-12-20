import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { TEYVAT_TILES } from "@/lib/solsticeEngine";
import { createTeyvatTileLayer, loadBlackTiles, loadLeaflet } from "@/lib/teyvatTileLayer";

const InspectorMap = forwardRef(function InspectorMap(
  { fullPoints, visiblePoints, startPoint, smoothRoute, crossings = 0, fitKey, drawerOpen = true, onZoomChange },
  ref,
) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const leafletRef = useRef(null);
  const routeLayerRef = useRef(null);
  const visibleRef = useRef(visiblePoints);
  visibleRef.current = visiblePoints;

  const [mapReady, setMapReady] = useState(false);

  const resetView = useCallback(() => {
    const map = mapRef.current;
    const L = leafletRef.current;
    if (!map || !L) return;
    map.invalidateSize({ animate: false });
    map.fitBounds(L.latLngBounds(TEYVAT_TILES.allTeyvatBounds), {
      padding: [10, 10],
      animate: true,
      duration: 0.4,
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
        padding: [10, 10],
        animate: false,
      });
      return;
    }
    map.fitBounds(L.latLngBounds(pts.map((p) => p.latLng)), {
      padding: [22, 22],
      maxZoom: 13.5,
      animate: false,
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

  // Initialize SSR-safe Leaflet HD tile map inside Inspector Drawer
  useEffect(() => {
    let cancelled = false;
    let mapInstance = null;
    let ro = null;
    let lastW = 0;
    let lastH = 0;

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

      const syncZoom = () => onZoomChange?.(mapInstance.getZoom());
      mapInstance.on("zoom zoomend", syncZoom);

      const pts = visibleRef.current;
      if (pts && pts.length) {
        mapInstance.fitBounds(L.latLngBounds(pts.map((p) => p.latLng)), {
          padding: [22, 22],
          maxZoom: 13.5,
          animate: false,
        });
      } else {
        mapInstance.fitBounds(L.latLngBounds(TEYVAT_TILES.allTeyvatBounds), {
          padding: [10, 10],
          animate: false,
        });
      }
      syncZoom();

      lastW = containerRef.current.clientWidth;
      lastH = containerRef.current.clientHeight;
      if (typeof ResizeObserver !== "undefined") {
        ro = new ResizeObserver((entries) => {
          const rect = entries[0]?.contentRect;
          if (!rect || rect.width < 10 || rect.height < 10) return;
          const wasHidden = lastW < 10 || lastH < 10;
          if (wasHidden || Math.abs(rect.width - lastW) > 6 || Math.abs(rect.height - lastH) > 6) {
            lastW = rect.width;
            lastH = rect.height;
            mapInstance?.invalidateSize({ animate: false });
            if (wasHidden) fitRoute();
          }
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
      setMapReady(false);
    };
  }, [fitRoute, onZoomChange]);

  // Refit route when item, smartStack, or excluded regions change
  useEffect(() => {
    if (!mapReady) return;
    fitRoute();
  }, [fitKey, mapReady, fitRoute]);

  // Invalidate Leaflet size & refit cleanly after overlay drawer slide-in transition
  useEffect(() => {
    if (!mapReady || !drawerOpen) return;
    const t = window.setTimeout(() => {
      mapRef.current?.invalidateSize({ animate: false });
      fitRoute();
    }, 320);
    return () => window.clearTimeout(t);
  }, [drawerOpen, mapReady, fitRoute]);

  // Render route polyline and markers on Leaflet
  useEffect(() => {
    if (!mapReady) return;
    const L = leafletRef.current;
    const layer = routeLayerRef.current;
    if (!L || !layer) return;

    layer.clearLayers();

    if (visiblePoints.length > 1) {
      L.polyline(
        visiblePoints.map((p) => p.latLng),
        {
          color: smoothRoute ? "rgba(245,207,139,0.78)" : "rgba(239,68,84,0.85)",
          weight: smoothRoute ? 1.8 : 1.5,
          dashArray: smoothRoute ? null : "5 4",
          lineCap: "round",
          lineJoin: "round",
          interactive: false,
        },
      ).addTo(layer);
    }

    const dotRadius = fullPoints.length > 260 ? 3.5 : 4.5;
    for (const point of fullPoints) {
      const skipped = point.index < startPoint;
      const isStart = point.index === startPoint;
      const marker = L.circleMarker(point.latLng, {
        radius: isStart ? dotRadius + 1.5 : dotRadius,
        color: isStart ? "#ffffff" : "#09070e",
        weight: isStart ? 1.6 : 1.1,
        fillColor: point.color,
        fillOpacity: skipped ? 0.25 : 1,
        opacity: skipped ? 0.35 : 1,
      });
      marker.bindTooltip(
        `<span style="color:#e4be78">#${point.index}</span> · ${point.region || "Teyvat"} · ${point.label}`,
        {
          className: "sol-map-tooltip",
          direction: "top",
          offset: [0, -5],
        },
      );
      marker.addTo(layer);
    }
  }, [fullPoints, visiblePoints, startPoint, smoothRoute, mapReady]);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-black">
      <div
        ref={containerRef}
        className="sol-leaflet-map h-full w-full"
        aria-label="Teyvat interactive map"
      />

      <span className="pointer-events-none absolute bottom-1.5 left-1.5 z-[500] rounded border border-white/10 bg-black/70 px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.14em] text-sol-mist backdrop-blur">
        {visiblePoints.length} / {fullPoints.length} pts live
      </span>

      <span
        className={`pointer-events-none absolute bottom-1.5 right-1.5 z-[500] rounded border px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.12em] backdrop-blur ${
          smoothRoute
            ? "border-sol-gold/30 bg-black/70 text-sol-gold"
            : "border-sol-crimson/40 bg-black/70 text-sol-crimson"
        }`}
      >
        {smoothRoute ? "Smoothed" : "Raw"} · {crossings} cross
      </span>

      {visiblePoints.length === 0 && (
        <div className="pointer-events-none absolute inset-0 z-[500] flex flex-col items-center justify-center bg-[#07060b]/75 text-center">
          <p className="font-mono text-[9px] text-sol-ink/90">All active regions excluded</p>
          <p className="mt-0.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-sol-mist">
            Click a chip below or Reset
          </p>
        </div>
      )}
    </div>
  );
});

export default InspectorMap;
