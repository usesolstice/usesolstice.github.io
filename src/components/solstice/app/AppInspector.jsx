import { useMemo, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Layers, Minus, Plus, Star, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { ITEM_ROUTE_GROUPS } from "@/lib/solstice-builtin-coords";
import { GROUP_COLORS, expandRouteGroups, runSolsticePipeline } from "@/lib/solsticeEngine";
import InspectorMap from "./InspectorMap";

function leafletZoomToSolsticeMultiplier(leafletZoom) {
  return Math.max(0.65, Math.min(10, (1322.5 / 400) * Math.pow(2, leafletZoom - 10)));
}

export default function AppInspector({
  item,
  drawerOpen = true,
  onClose,
  startPoint,
  onStartPoint,
  excludedRegions,
  onToggleRegion,
  smoothRoute,
  smartStack,
  have,
  onHave,
  skippedMaterials = {},
  onToggleSkip,
  doneCooldowns = {},
  onMarkDone,
  queued = false,
  onToggleQueue,
  favorited = false,
  onToggleFavorite,
  onReset,
}) {
  const mapRef = useRef(null);
  const [zoom, setZoom] = useState(10);

  const groups = useMemo(() => {
    const raw = ITEM_ROUTE_GROUPS[item.id] || [];
    return smartStack || raw.length <= 1 ? raw : raw.slice(0, 1);
  }, [item.id, smartStack]);

  const rawPoints = useMemo(() => expandRouteGroups(ITEM_ROUTE_GROUPS[item.id] || [], { smartMode: smartStack }), [
    item.id,
    smartStack,
  ]);

  const pipeline = useMemo(
    () =>
      runSolsticePipeline(rawPoints, {
        excludedRegions,
        smoothRoute,
        dedupe: true,
        twoOpt: false,
        startFromPoint: startPoint,
      }),
    [rawPoints, excludedRegions, smoothRoute, startPoint],
  );

  const { regionChips, fullOrdered, visiblePoints, startFromPoint: clampedStart, metrics } = pipeline;
  const totalPoints = fullOrdered.length;
  const realTotalPoints = groups.reduce((acc, g) => acc + (g.totalRealPoints || g.points?.length || 0), 0);
  const materials = item.materials || [];
  const fitKey = `${item.id}:${smartStack ? 1 : 0}:${excludedRegions.join(",")}`;
  const zoomMultiplier = leafletZoomToSolsticeMultiplier(zoom);

  const handleReset = () => {
    onReset();
    requestAnimationFrame(() => mapRef.current?.resetView());
  };

  return (
    <div className="flex h-full flex-col">
      {/* Top Bar */}
      <div className="flex items-start gap-2.5 border-b border-white/[0.08] px-4 py-3">
        <div
          className={`grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-[12px] border border-white/[0.12] bg-[radial-gradient(circle_at_50%_30%,rgba(239,68,84,0.22),rgba(14,11,20,0.9))] ${
            item.kind === "characters" ? "" : "p-1.5"
          }`}
        >
          {item.icon ? (
            <Image
              src={item.icon}
              alt={item.name}
              className={`h-full w-full ${item.kind === "characters" ? "object-cover object-top" : "object-contain"}`}
              fittingType={item.kind === "characters" ? "fill" : "fit"}
            />
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[16px] font-bold leading-snug text-sol-ink">{item.name}</p>
          <p className="truncate text-[11.5px] text-sol-mist">{item.sub}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex rounded border border-white/[0.14] bg-white/[0.05] px-1.5 py-[2px] font-mono text-[8.5px] uppercase tracking-[0.08em] text-sol-mist">
              {item.domainDays ? `Domain: ${item.domainDays}` : `${realTotalPoints || totalPoints} pts`}
            </span>
            {realTotalPoints > totalPoints && (
              <span className="inline-flex rounded border border-sol-gold/30 bg-sol-gold/10 px-1.5 py-[2px] font-mono text-[8.5px] text-sol-gold">
                Preview {totalPoints}/{realTotalPoints.toLocaleString("en-US")}
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspector"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] border border-white/[0.1] bg-white/[0.04] text-sol-mist transition-colors hover:border-sol-crimson/60 hover:text-sol-ink"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Start from Point # */}
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-sol-mist">Start from Point #</span>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => onStartPoint(Math.max(1, clampedStart - 1))}
            aria-label="Previous point"
            className="grid h-6 w-6 place-items-center rounded border border-white/10 text-sol-mist transition-colors hover:border-sol-gold/50 hover:text-sol-ink"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="min-w-[32px] rounded border border-sol-gold/35 bg-sol-gold/[0.08] py-0.5 text-center font-mono text-[11px] font-semibold text-sol-gold">
            {clampedStart}
          </span>
          <button
            type="button"
            onClick={() => onStartPoint(Math.min(Math.max(1, totalPoints), clampedStart + 1))}
            aria-label="Next point"
            className="grid h-6 w-6 place-items-center rounded border border-white/10 text-sol-mist transition-colors hover:border-sol-gold/50 hover:text-sol-ink"
          >
            <Plus className="h-3 w-3" />
          </button>
          <span className="ml-0.5 font-mono text-[10px] text-sol-mist/75">/ {totalPoints}</span>
        </div>
      </div>

      {/* Scrollable Inspector Body */}
      <div className="sol-scroll min-h-0 flex-1 overflow-y-auto px-4 py-3">
        <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-sol-mist">
          <span className="truncate">Teyvat Map · {visiblePoints.length} pts</span>
          <span className="flex shrink-0 items-center gap-1">
            <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[9.5px] font-semibold normal-case tabular-nums text-sol-gold">
              {zoomMultiplier.toFixed(1)}x
            </span>
            <button
              type="button"
              onClick={() => mapRef.current?.fitRoute()}
              className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[9.5px] transition-colors hover:border-sol-gold/45 hover:text-sol-ink"
            >
              Fit
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[9.5px] transition-colors hover:border-sol-gold/45 hover:text-sol-ink"
            >
              Reset
            </button>
          </span>
        </div>

        <div className="mt-2">
          <InspectorMap
            ref={mapRef}
            fullPoints={fullOrdered}
            visiblePoints={visiblePoints}
            startPoint={clampedStart}
            smoothRoute={smoothRoute}
            crossings={metrics.crossings}
            fitKey={fitKey}
            drawerOpen={drawerOpen}
            onZoomChange={setZoom}
          />
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {regionChips.map((chip) => {
            const on = !chip.excluded;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => onToggleRegion(chip.id)}
                aria-pressed={on}
                className={`flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9.5px] transition-colors ${
                  on
                    ? "border-sol-live/40 bg-sol-live/12 text-sol-live"
                    : "border-[#f87171]/40 bg-[#f87171]/12 text-[#f87171] line-through"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: on ? "#34d399" : "#f87171" }} />
                {chip.label}
                <span className="text-[9px] opacity-80">{chip.count}</span>
              </button>
            );
          })}
        </div>

        {materials.length > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-sol-gold">
                Ascension Materials
              </p>
              <span className="rounded border border-sol-gold/30 bg-sol-gold/[0.08] px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.08em] text-sol-gold">
                Target Lv.90
              </span>
            </div>

            <div className="mt-2 space-y-1.5">
              {materials.map((material, idx) => {
                const key = `${item.id}:${material.name}`;
                const skipped = Boolean(skippedMaterials[key]);
                const checked = !skipped;
                const isDoneCooldown = Boolean(doneCooldowns[key]);
                const owned = Math.min(material.need, Math.max(0, Number(have[key]) || 0));
                const missing = Math.max(0, material.need - owned);
                const showMarkDone = Boolean(material.isSpecialty) || (idx === 0 && item.kind === "characters");

                return (
                  <div
                    key={material.name}
                    className={`flex flex-wrap items-center gap-2 rounded-[10px] border border-white/[0.08] bg-white/[0.04] px-2.5 py-2 transition-opacity ${
                      skipped ? "opacity-45" : ""
                    }`}
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      aria-label={`Include ${material.name}`}
                      onClick={() => onToggleSkip?.(key)}
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border transition-colors ${
                        checked
                          ? "border-[#ef4454] bg-[#ef4454] text-white"
                          : "border-white/25 bg-black/40 text-transparent"
                      }`}
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </button>

                    {material.icon ? (
                      <Image src={material.icon} alt="" className="h-6 w-6 shrink-0 object-contain" fittingType="fit" />
                    ) : null}

                    <div className="min-w-0 flex-1">
                      <p className={`truncate text-[11.5px] font-medium text-sol-ink ${skipped ? "line-through" : ""}`}>
                        {material.name}
                      </p>
                      {isDoneCooldown && (
                        <span className="mt-0.5 inline-flex items-center rounded-full border border-[rgba(251,191,36,0.4)] bg-[rgba(251,191,36,0.14)] px-1.5 py-[1px] font-mono text-[8.5px] font-semibold text-amber-300">
                          48h respawn
                        </span>
                      )}
                    </div>

                    <div className="ml-auto flex shrink-0 items-center gap-1.5">
                      {showMarkDone && (
                        <button
                          type="button"
                          onClick={() => onMarkDone?.(key, material.need, material.name)}
                          className={`rounded-full border px-2 py-[2px] text-[10px] font-semibold transition-colors ${
                            isDoneCooldown
                              ? "border-[rgba(52,211,153,0.5)] bg-[rgba(16,185,129,0.18)] text-[#6ee7b7]"
                              : "border-white/15 bg-white/[0.05] text-sol-mist hover:border-sol-live/55 hover:text-sol-ink"
                          }`}
                        >
                          {isDoneCooldown ? "Done ✓" : "Mark Done"}
                        </button>
                      )}

                      <label className="flex items-center gap-1 font-mono text-[8.5px] uppercase text-sol-mist">
                        Have
                        <input
                          type="number"
                          min="0"
                          max={material.need}
                          value={have[key] ?? ""}
                          placeholder="0"
                          onChange={(event) => onHave(key, event.target.value)}
                          aria-label={`Owned ${material.name}`}
                          className="w-11 rounded-[6px] border border-white/15 bg-black/55 px-1 py-0.5 text-center font-mono text-[10.5px] text-sol-ink focus:border-sol-gold/55 focus:outline-none"
                        />
                      </label>

                      <span
                        className={`rounded-full px-1.5 py-0.5 font-mono text-[9.5px] font-bold ${
                          missing === 0
                            ? "border border-[rgba(52,211,153,0.4)] bg-sol-live/15 text-[#6ee7b7]"
                            : "border border-[rgba(228,190,120,0.35)] bg-sol-gold/15 text-sol-gold"
                        }`}
                      >
                        {missing === 0 ? "Done" : `Need ${missing}`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {groups.length > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-sol-gold">
                <Layers className="h-3 w-3" />
                Route Stack Preview
              </p>
              <span className="font-mono text-[9.5px] tabular-nums text-sol-mist/80">
                {metrics.distance.toLocaleString("en-US")} m
              </span>
            </div>
            <div className="mt-2 space-y-1.5">
              {groups.map((route, gi) => {
                const count = route.totalRealPoints || route.points?.length || 0;
                const dotColor = GROUP_COLORS[gi % GROUP_COLORS.length];
                return (
                  <div
                    key={route.name}
                    className="flex items-center gap-2.5 rounded-[10px] border border-sol-gold/20 bg-sol-gold/[0.04] px-3 py-2"
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: dotColor, border: "1px solid #09070e" }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11.5px] font-medium text-sol-ink/95">{route.name}</p>
                      <p className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-sol-mist/75">
                        {route.source}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] font-bold text-sol-gold">
                      {count.toLocaleString("en-US")} pts
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <p className="mt-3 flex items-center gap-1 font-mono text-[8.5px] text-sol-mist/65">
          <ChevronLeft className="h-3 w-3" />
          Scroll to zoom · Drag to pan
          <ChevronRight className="h-3 w-3" />
        </p>
      </div>

      {/* Drawer Footer */}
      <div className="flex items-center gap-2 border-t border-white/[0.08] bg-[rgba(14,11,22,0.85)] px-4 py-3">
        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label={favorited ? `Unfavorite ${item.name}` : `Favorite ${item.name}`}
          aria-pressed={favorited}
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border transition-colors ${
            favorited
              ? "border-[rgba(251,191,36,0.5)] bg-[rgba(251,191,36,0.14)] text-[#fbbf24]"
              : "border-white/[0.12] bg-white/[0.04] text-sol-mist hover:border-sol-gold/45 hover:text-[#fbbf24]"
          }`}
        >
          <Star className={`h-4 w-4 ${favorited ? "fill-current" : ""}`} />
        </button>
        <button
          type="button"
          onClick={onToggleQueue}
          className={`flex-1 rounded-full py-2.5 text-[12.5px] font-bold transition-all ${
            queued
              ? "border border-[rgba(52,211,153,0.5)] bg-[rgba(16,185,129,0.2)] text-[#6ee7b7]"
              : "cta-grad text-white shadow-[0_6px_18px_rgba(239,68,84,0.35)] hover:brightness-110"
          }`}
        >
          {queued ? "In Farming Queue ✓" : "Add to Farming Queue"}
        </button>
      </div>
    </div>
  );
}
