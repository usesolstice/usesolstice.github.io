import { useMemo, useRef, useState } from "react";
import { Minus, Plus, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import GlassCard from "../GlassCard";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import RouteMap from "../RouteMap";
import { ROUTE_ENGINE_RAW_POINTS } from "@/lib/solstice-builtin-coords";
import { runSolsticePipeline } from "@/lib/solsticeEngine";

const MODES = [
  { id: "raw", label: "Raw Pack" },
  { id: "smoothed", label: "Smoothed" },
];

export default function RouteEngineTab() {
  const mapRef = useRef(null);
  const [mode, setMode] = useState("smoothed");
  const [excludedRegions, setExcludedRegions] = useState([]);
  const [startPoint, setStartPoint] = useState(1);
  const [zoom, setZoom] = useState(12);

  const raw = mode === "raw";

  const pipeline = useMemo(
    () =>
      runSolsticePipeline(ROUTE_ENGINE_RAW_POINTS, {
        excludedRegions,
        smoothRoute: !raw,
        dedupe: !raw,
        twoOpt: !raw,
        baselineTwoOpt: true,
        startFromPoint: startPoint,
      }),
    [raw, excludedRegions, startPoint],
  );

  const { regionChips, fullOrdered, visiblePoints, startFromPoint: clampedStart, metrics } = pipeline;
  const fitKey = `${mode}:${excludedRegions.join(",")}`;

  const stats = [
    {
      label: "Travel Distance",
      value: `${metrics.distance.toLocaleString("en-US")} m`,
      tone: raw ? "text-sol-crimson" : "text-sol-live",
    },
    {
      label: "Path Crossings",
      value: String(metrics.crossings),
      tone: metrics.crossings === 0 ? "text-sol-live" : "text-[#f87171]",
    },
    {
      label: "Sharp Reversals",
      value: String(metrics.reversals),
      tone: metrics.reversals <= 2 ? "text-sol-live" : "text-[#f87171]",
    },
    {
      label: "Overlap Nodes Removed",
      value: String(metrics.overlapRemovedCount),
      tone: "text-sol-gold",
    },
    {
      label: "% Saved",
      value: `−${metrics.savedPercent}%`,
      tone: metrics.savedPercent > 0 ? "text-sol-live" : "text-sol-mist",
    },
  ];

  const toggleRegion = (id) => {
    setExcludedRegions((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));
    setStartPoint(1);
  };

  const reset = () => {
    setExcludedRegions([]);
    setStartPoint(1);
    requestAnimationFrame(() => mapRef.current?.resetView());
  };

  return (
    <section className="relative px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Route engine"
          title="Straight lines across the real Teyvat map."
          description="Every waypoint below uses Solstice's exact 1:1 world-to-map projection on the full Teyvat map. Toggle the raw pack order against the smoothed run and watch crossings, reversals, overlap dedupe and real meter distances recompute live."
        />

        <Reveal delay={100} className="mt-9">
          <GlassCard spotlight={false} className="rounded-3xl p-3 sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-sol-mist">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sol-live" />
                {metrics.liveNodes} live nodes
              </span>

              <div className="relative ml-auto flex rounded-full border border-white/10 bg-black/40 p-1">
                <span
                  aria-hidden="true"
                  className="cta-grad absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: raw ? "translateX(0)" : "translateX(100%)" }}
                />
                {MODES.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setMode(entry.id);
                      setStartPoint(1);
                    }}
                    aria-pressed={mode === entry.id}
                    className={`relative z-10 min-h-[34px] rounded-full px-3.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                      mode === entry.id ? "text-white" : "text-sol-mist hover:text-sol-ink"
                    }`}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1">
                <span className="min-w-[52px] text-center font-mono text-[9px] tabular-nums text-sol-mist">
                  {zoom >= 13 ? `HD Z${zoom.toFixed(1)}` : `Z${zoom.toFixed(1)}`}
                </span>
                {[
                  { icon: ZoomOut, label: "Zoom out", action: () => mapRef.current?.zoomOut() },
                  { icon: ZoomIn, label: "Zoom in", action: () => mapRef.current?.zoomIn() },
                  { icon: RotateCcw, label: "Reset view", action: reset },
                ].map(({ icon: Icon, label, action }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={action}
                    aria-label={label}
                    title={label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-sol-mist transition-colors hover:border-sol-gold/40 hover:text-sol-ink"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => mapRef.current?.fitRoute()}
                  className="rounded-lg border border-white/10 bg-white/[0.02] px-2 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-sol-mist transition-colors hover:border-sol-gold/40 hover:text-sol-ink"
                >
                  Fit
                </button>
              </div>
            </div>

            <div className="mt-3">
              <RouteMap
                ref={mapRef}
                fullPoints={fullOrdered}
                visiblePoints={visiblePoints}
                mode={mode}
                crossings={metrics.crossings}
                regionChips={regionChips}
                startPoint={clampedStart}
                fitKey={fitKey}
                onZoomChange={setZoom}
              />
            </div>

            <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="flex flex-wrap items-center gap-1.5">
                {regionChips.map((chip) => {
                  const on = !chip.excluded;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => toggleRegion(chip.id)}
                      aria-pressed={on}
                      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
                        on
                          ? "border-sol-live/40 bg-sol-live/10 text-sol-live"
                          : "border-[#f87171]/40 bg-[#f87171]/10 text-[#f87171]"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: on ? "#34d399" : "#f87171" }} />
                      {chip.label}
                      <span className="text-[8px] opacity-75">{chip.count}</span>
                    </button>
                  );
                })}
                <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-sol-mist/70">
                  green = included · red = excluded
                </span>
              </div>

              <div className="flex items-center gap-2 lg:ml-auto">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-sol-mist">
                  Start from Point #
                </span>
                <button
                  type="button"
                  onClick={() => setStartPoint((value) => Math.max(1, value - 1))}
                  aria-label="Previous point"
                  className="flex h-6 w-6 items-center justify-center rounded border border-white/10 text-sol-mist transition-colors hover:border-sol-gold/40 hover:text-sol-ink"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <input
                  type="range"
                  min="1"
                  max={Math.max(1, fullOrdered.length)}
                  value={clampedStart}
                  onChange={(event) => setStartPoint(Number(event.target.value))}
                  aria-label="Start from point"
                  className="h-1 w-24 accent-[#ef4454] sm:w-32"
                />
                <button
                  type="button"
                  onClick={() => setStartPoint((value) => Math.min(Math.max(1, fullOrdered.length), value + 1))}
                  aria-label="Next point"
                  className="flex h-6 w-6 items-center justify-center rounded border border-white/10 text-sol-mist transition-colors hover:border-sol-gold/40 hover:text-sol-ink"
                >
                  <Plus className="h-3 w-3" />
                </button>
                <span className="min-w-[44px] rounded border border-sol-gold/30 bg-sol-gold/[0.08] px-1.5 py-0.5 text-center font-mono text-[10px] text-sol-gold">
                  {clampedStart} / {fullOrdered.length || 1}
                </span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-2.5 py-2"
                >
                  <p className="font-mono text-[8px] uppercase leading-tight tracking-[0.14em] text-sol-mist">
                    {stat.label}
                  </p>
                  <p key={`${stat.label}-${mode}-${stat.value}`} className={`fade-swap mt-1 font-mono text-[13px] ${stat.tone}`}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-2.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-sol-mist/70">
              {raw
                ? `Raw pack · ${metrics.overlapRemovedCount} duplicate nodes under 2.5 m flagged`
                : `Smoothed · ${metrics.overlapRemovedCount} duplicate nodes under 2.5 m merged · ${metrics.crossings} crossings`}
            </p>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
