import { useMemo, useRef, useState } from "react";
import { Check, Clock, Copy, Layers, Minus, Plus, Sparkles, Trash2 } from "lucide-react";
import { Image } from "@/components/ui/image";
import { ITEM_ROUTE_GROUPS } from "@/lib/solstice-builtin-coords";
import { ALL_ITEMS, REGION_MAP } from "@/lib/solstice-route-data";
import { GROUP_COLORS, runSolsticePipeline } from "@/lib/solsticeEngine";
import InspectorMap from "./InspectorMap";

const KIND_LABELS = {
  characters: "Characters",
  weapons: "Weapons",
  enemies: "Enemies",
  reroll: "Reroll",
};

function leafletZoomToSolsticeMultiplier(leafletZoom) {
  return Math.max(0.65, Math.min(10, (1322.5 / 400) * Math.pow(2, leafletZoom - 10)));
}

function getCategoryLabel(entry) {
  if (!entry) return "Route";
  if (entry.regionId) return REGION_MAP[entry.regionId]?.name || "Region Route";
  return KIND_LABELS[entry.kind] || "Route";
}

function encodePresetCode(preset) {
  const payload = JSON.stringify({ n: preset.name, t: preset.targets });
  const bytes = new TextEncoder().encode(payload);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `SOLSTICE-PRESET:${window.btoa(binary)}`;
}

export default function AppQueueView({
  queue,
  onMoveItem,
  onRemoveItem,
  onAddItem,
  onClearQueue,
  onMarkAllDone,
  doneCooldowns = {},
  presets,
  onSavePreset,
  onLoadPreset,
  onDeletePreset,
  onImportPreset,
  exporter,
  smartStack,
  smoothRoute,
  startPoint,
  onStartPoint,
  excludedRegions,
  onToggleRegion,
  onResetRegions,
  onNotify,
}) {
  const mapRef = useRef(null);
  const [zoom, setZoom] = useState(10);
  const [presetName, setPresetName] = useState("");
  const [importCode, setImportCode] = useState("");
  const [delaySec, setDelaySec] = useState(3);

  const queueEntries = useMemo(
    () =>
      queue.map((id) => {
        const entry = ALL_ITEMS.find((item) => item.id === id);
        return { id, entry };
      }),
    [queue],
  );

  // Merge coordinates across all queued targets (with Smart Stack route deduplication when ON)
  const merged = useMemo(() => {
    const seenFolders = new Map();
    const sharedDeduped = [];
    const segments = [];
    const rawPoints = [];
    let sharedDupPoints = 0;
    let groupIdx = 0;

    for (const { id, entry } of queueEntries) {
      const targetName = entry?.name || id;
      const groups = ITEM_ROUTE_GROUPS[id] || [];
      for (const grp of groups) {
        const pts = grp.points || [];
        if (!pts.length) continue;

        if (smartStack && seenFolders.has(grp.name)) {
          sharedDeduped.push({
            folder: grp.name,
            skippedFor: targetName,
            alreadyIncludedBy: seenFolders.get(grp.name),
            skippedPoints: pts.length,
          });
          sharedDupPoints += pts.length;
          continue;
        }

        if (!seenFolders.has(grp.name)) {
          seenFolders.set(grp.name, targetName);
        }

        const color = GROUP_COLORS[groupIdx % GROUP_COLORS.length];
        const sid = Number(grp.sceneId || 3);
        const startIdx = rawPoints.length + 1;
        for (const tuple of pts) {
          const [x, y, z] = tuple;
          rawPoints.push({
            x,
            y,
            z,
            g: groupIdx,
            label: grp.name,
            sceneId: sid,
            lockedRegion: grp.lockedRegion || null,
            color,
            requestedBy: targetName,
          });
        }
        segments.push({
          key: `${id}:${grp.name}:${groupIdx}`,
          name: grp.name,
          source: grp.source || "Built-in",
          requestedBy: targetName,
          points: pts.length,
          from: startIdx,
          to: rawPoints.length,
          color,
        });
        groupIdx += 1;
      }
    }

    const pipeline = runSolsticePipeline(rawPoints, {
      excludedRegions,
      smoothRoute,
      dedupe: smartStack,
      twoOpt: false,
      startFromPoint: startPoint,
    });

    const totalDupesRemoved = sharedDupPoints + pipeline.metrics.overlapRemovedCount;
    return {
      segments,
      sharedDeduped,
      sharedDupPoints,
      totalDupesRemoved,
      pipeline,
    };
  }, [queueEntries, smartStack, smoothRoute, excludedRegions, startPoint]);

  const { segments, sharedDeduped, totalDupesRemoved, pipeline } = merged;
  const { regionChips, fullOrdered, visiblePoints, startFromPoint: clampedStart, metrics } = pipeline;
  const totalPoints = fullOrdered.length;
  const fitKey = `${queue.join(",")}:${smartStack ? 1 : 0}:${excludedRegions.join(",")}`;
  const zoomMultiplier = leafletZoomToSolsticeMultiplier(zoom);
  const canBuild = queue.length > 0 && totalPoints > 0;
  const rerollEntriesCount = queueEntries.filter(({ entry }) => entry?.kind === "reroll").length;
  const estPrimogems = rerollEntriesCount > 0 ? rerollEntriesCount * 1650 : 0;
  const safeDelay = Math.max(0.1, Math.min(20, Number(delaySec) || 3));
  const estMinutes = Math.max(1, Math.round((visiblePoints.length * safeDelay) / 60));

  const exportPreviewText =
    exporter === "unicore"
      ? "1 merged waypoints.json · 1-click Undo backup"
      : exporter === "slash"
        ? "1 merged solstice.json (sgi-teleports v1) · .solstice.bak Undo"
        : exporter === "shika"
          ? "Flat TP_<n>.json directly in .shikahub\\shika\\teleports · auto-wipe & Undo"
          : smartStack
            ? "1 merged All-in-One folder · TP_<n>.json (sceneId auto-stamped)"
            : `${queue.length} per-item subfolder${queue.length === 1 ? "" : "s"} · TP_<n>.json`;

  const handleSavePreset = () => {
    if (!queue.length) return;
    const savedName = onSavePreset(presetName.trim());
    if (savedName) setPresetName("");
  };

  const handleCopyPreset = async (preset) => {
    try {
      const code = encodePresetCode(preset);
      try {
        await navigator.clipboard?.writeText(code);
      } catch {
        // Ignore clipboard permission errors in sandboxed iframes
      }
      onNotify?.(`Copied SOLSTICE-PRESET code for "${preset.name}"`);
    } catch {
      onNotify?.("Could not generate preset code");
    }
  };

  const handleImportPreset = () => {
    if (!importCode.trim()) return;
    const ok = onImportPreset(importCode.trim());
    if (ok) setImportCode("");
  };

  const handleBuild = () => {
    if (!canBuild) return;
    if (exporter === "antiaddict") {
      const folderLabel = smartStack ? "1 merged folder" : `${queue.length} subfolder${queue.length === 1 ? "" : "s"}`;
      onNotify?.(
        `Built AntiAddict ${folderLabel} · ${visiblePoints.length} TP_<n>.json points · sceneId auto-stamped`,
      );
    } else if (exporter === "shika") {
      onNotify?.(
        `Swapped Shika directly in .shikahub\\shika\\teleports · ${visiblePoints.length} TP_<n>.json files (old TPs wiped · Undo saved)`,
      );
    } else if (exporter === "slash") {
      onNotify?.(
        `Swapped Slash solstice.json (sgi-teleports) · ${visiblePoints.length} points merged · .solstice.bak saved`,
      );
    } else {
      onNotify?.(
        `Swapped Unicore waypoints.json · ${visiblePoints.length} points merged · Undo backup saved`,
      );
    }
  };

  const handleReset = () => {
    onResetRegions();
    requestAnimationFrame(() => mapRef.current?.resetView());
  };

  return (
    <div className="sol-scroll flex min-w-0 flex-1 flex-col overflow-y-auto px-4 pb-8 pt-5 sm:px-6">
      {/* .stage-hero */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="grid h-[58px] w-[58px] shrink-0 place-items-center overflow-hidden rounded-[15px] border border-[rgba(245,158,11,0.34)] bg-[linear-gradient(135deg,rgba(239,68,84,0.18),rgba(245,158,11,0.16))] text-sol-gold shadow-[0_8px_24px_rgba(0,0,0,0.32)]">
            <Layers className="h-7 w-7" />
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="bg-gradient-to-r from-white to-[#e4be78] bg-clip-text font-display text-[23px] font-bold leading-tight tracking-[-0.03em] text-transparent sm:text-[26px]">
                Farming Queue
              </h3>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-[3px] text-[11px] font-bold ${
                  smartStack
                    ? "border-[rgba(245,158,11,0.34)] bg-[rgba(245,158,11,0.14)] text-sol-gold"
                    : "border-white/[0.14] bg-white/[0.05] text-sol-mist"
                }`}
              >
                {smartStack && <Check className="h-3 w-3 stroke-[2.5]" />}
                {smartStack ? "Smart Stack" : "Per-Item Folders"}
              </span>
            </div>
            <p className="mt-1 text-[12.5px] text-sol-mist">
              {queue.length} target{queue.length === 1 ? "" : "s"} queued · Shared materials auto-deduplicated
            </p>
          </div>
        </div>

        {queue.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllDone}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[rgba(52,211,153,0.45)] bg-[rgba(16,185,129,0.16)] px-3 py-1.5 text-[12px] font-semibold text-[#6ee7b7] transition-colors hover:border-[#34d399] hover:bg-[rgba(16,185,129,0.28)]"
            >
              <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              Mark All Done
            </button>
            <button
              type="button"
              onClick={onClearQueue}
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/[0.12] bg-white/[0.05] px-3 py-1.5 text-[12px] font-semibold text-sol-mist transition-colors hover:border-sol-crimson/60 hover:bg-sol-crimson/15 hover:text-sol-ink"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Queue
            </button>
          </div>
        )}
      </div>

      {/* 2-Column Queue Layout */}
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(0,1fr)_410px]">
        {/* Left Column: Queued Targets & Saved Daily Presets */}
        <div className="flex min-w-0 flex-col gap-4">
          {/* Target Queue List */}
          <div className="rounded-2xl border border-white/[0.08] bg-[rgba(22,17,31,0.68)] p-4 backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-sol-gold">
                Queued Targets
              </p>
              <span className="font-mono text-[10px] tabular-nums text-sol-mist">
                {queue.length} item{queue.length === 1 ? "" : "s"}
              </span>
            </div>

            {queueEntries.length > 0 ? (
              <div className="flex flex-col gap-2">
                {queueEntries.map(({ id, entry }, idx) => (
                  <div
                    key={`${id}-${idx}`}
                    className="flex items-center justify-between gap-2.5 rounded-[12px] border border-white/[0.08] bg-[rgba(28,22,38,0.72)] px-3 py-2.5 transition-colors hover:border-white/[0.16]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[9px] border border-white/[0.12] bg-[radial-gradient(circle_at_50%_35%,rgba(239,68,84,0.16),rgba(14,11,20,0.92))]">
                        {entry?.icon ? (
                          <Image
                            src={entry.icon}
                            alt={entry.name}
                            className={`h-full w-full ${entry.kind === "characters" ? "object-cover object-top" : "object-contain p-1"}`}
                            fittingType={entry.kind === "characters" ? "fill" : "fit"}
                          />
                        ) : (
                          <Layers className="h-4 w-4 text-sol-gold/60" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="truncate text-[13.5px] font-bold text-sol-ink">
                            {entry?.name || id}
                          </p>
                          {doneCooldowns[`queue:${id}`] && (
                            <span className="shrink-0 rounded-full border border-sol-live/40 bg-sol-live/15 px-1.5 py-[1px] font-mono text-[8.5px] font-bold text-[#6ee7b7]">
                              Done ✓
                            </span>
                          )}
                        </div>
                        <p className="truncate text-[11px] text-sol-mist">
                          {getCategoryLabel(entry)}
                          {entry?.totalPoints ? ` · ${entry.totalPoints} pts` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => onMoveItem(idx, -1)}
                        aria-label={`Move ${entry?.name || id} up`}
                        title="Move Up"
                        className="grid h-7 w-7 place-items-center rounded-[7px] border border-white/[0.1] bg-white/[0.05] text-[12px] text-sol-mist transition-colors hover:border-sol-gold/55 hover:text-sol-ink disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={idx === queueEntries.length - 1}
                        onClick={() => onMoveItem(idx, 1)}
                        aria-label={`Move ${entry?.name || id} down`}
                        title="Move Down"
                        className="grid h-7 w-7 place-items-center rounded-[7px] border border-white/[0.1] bg-white/[0.05] text-[12px] text-sol-mist transition-colors hover:border-sol-gold/55 hover:text-sol-ink disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(idx)}
                        aria-label={`Remove ${entry?.name || id}`}
                        title="Remove"
                        className="grid h-7 w-7 place-items-center rounded-[7px] border border-white/[0.1] bg-white/[0.05] text-[11px] text-sol-mist transition-colors hover:border-sol-crimson/65 hover:bg-sol-crimson/15 hover:text-white"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-white/[0.12] bg-black/20 px-4 py-8 text-center">
                <p className="text-[13px] font-medium text-sol-ink/85">Your Farming Queue is empty.</p>
                <p className="mt-1 text-[11.5px] text-sol-mist">
                  Click <span className="font-mono text-sol-gold">+</span> on any card or route, or start with a quick add:
                </p>
                <div className="mt-3.5 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => onAddItem("anastasya")}
                    className="rounded-full border border-sol-gold/35 bg-sol-gold/10 px-3 py-1.5 text-[11.5px] font-semibold text-sol-gold transition-colors hover:border-sol-gold/70 hover:bg-sol-gold/20"
                  >
                    + Add Anastasya
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddItem("8-snezhnaya-local-specialties-flockingweed")}
                    className="rounded-full border border-sol-live/35 bg-sol-live/10 px-3 py-1.5 text-[11.5px] font-semibold text-sol-live transition-colors hover:border-sol-live/70 hover:bg-sol-live/20"
                  >
                    + Add Flockingweed
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Saved Daily Presets Panel */}
          <div className="rounded-2xl border border-white/[0.08] bg-[rgba(22,17,31,0.68)] p-4 backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-sol-gold">
                Saved Daily Presets
              </p>
              <span className="font-mono text-[10px] tabular-nums text-sol-mist">
                {presets.length} saved
              </span>
            </div>

            <div className="mb-3 flex flex-col gap-2 sm:flex-row">
              <input
                value={presetName}
                onChange={(event) => setPresetName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleSavePreset();
                }}
                placeholder="My Daily Farm…"
                aria-label="Daily preset name"
                className="min-w-0 flex-1 rounded-[10px] border border-white/[0.1] bg-[rgba(10,8,16,0.75)] px-3 py-2 text-[12px] text-sol-ink placeholder:text-sol-mist/70 focus:border-sol-crimson focus:outline-none"
              />
              <button
                type="button"
                disabled={!queue.length}
                onClick={handleSavePreset}
                className="shrink-0 rounded-[10px] border border-white/[0.12] bg-white/[0.06] px-3.5 py-2 text-[12px] font-semibold text-sol-ink transition-colors hover:border-sol-gold/55 hover:bg-sol-gold/15 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Save Current Queue
              </button>
            </div>

            <div className="space-y-2">
              {presets.map((preset) => (
                <div
                  key={preset.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-white/[0.07] bg-white/[0.03] px-3 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12.5px] font-bold text-sol-ink">{preset.name}</p>
                    <p className="truncate text-[10.5px] text-sol-mist">
                      {preset.targets
                        .map((tid) => ALL_ITEMS.find((x) => x.id === tid)?.name || tid)
                        .join(" + ")}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onLoadPreset(preset)}
                      className="rounded-[8px] border border-sol-gold/30 bg-sol-gold/10 px-2.5 py-1 text-[11px] font-semibold text-sol-gold transition-colors hover:border-sol-gold/60 hover:bg-sol-gold/20"
                    >
                      Load
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyPreset(preset)}
                      title="Copy SOLSTICE-PRESET code"
                      aria-label={`Copy code for ${preset.name}`}
                      className="inline-flex h-7 items-center gap-1 rounded-[8px] border border-white/[0.1] bg-white/[0.05] px-2 text-[11px] font-medium text-sol-mist transition-colors hover:border-sol-gold/50 hover:text-sol-ink"
                    >
                      <Copy className="h-3 w-3" />
                      <span className="hidden sm:inline">Copy Code</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeletePreset(preset.id)}
                      title="Delete preset"
                      aria-label={`Delete ${preset.name}`}
                      className="grid h-7 w-7 place-items-center rounded-[8px] border border-white/[0.1] bg-white/[0.05] text-[10.5px] text-sol-mist transition-colors hover:border-sol-crimson/60 hover:bg-sol-crimson/15 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-col gap-2 border-t border-white/[0.07] pt-3 sm:flex-row">
              <input
                value={importCode}
                onChange={(event) => setImportCode(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleImportPreset();
                }}
                placeholder="Paste SOLSTICE-PRESET: code…"
                aria-label="Import SOLSTICE-PRESET code"
                className="min-w-0 flex-1 rounded-[10px] border border-white/[0.1] bg-[rgba(10,8,16,0.75)] px-3 py-2 font-mono text-[11px] text-sol-ink placeholder:font-sans placeholder:text-sol-mist/70 focus:border-sol-crimson focus:outline-none"
              />
              <button
                type="button"
                onClick={handleImportPreset}
                className="shrink-0 rounded-[10px] border border-white/[0.12] bg-white/[0.06] px-3.5 py-2 text-[12px] font-semibold text-sol-ink transition-colors hover:border-sol-gold/55 hover:bg-sol-gold/15"
              >
                Import
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Merged Route Preview */}
        <div className="min-w-0 rounded-2xl border border-white/[0.09] bg-[rgba(22,17,31,0.76)] p-4 backdrop-blur-md">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-sol-gold">
              Combined Merged Preview
            </h4>
            <span className="font-mono text-[9.5px] tabular-nums text-sol-mist">
              {metrics.distance.toLocaleString("en-US")} m
            </span>
          </div>

          {/* Smart Stack Deduplication Banner */}
          {smartStack && (sharedDeduped.length > 0 || metrics.overlapRemovedCount > 0) && (
            <div className="mb-3 rounded-[10px] border border-[rgba(251,191,36,0.34)] bg-[rgba(251,191,36,0.10)] px-3 py-2 text-[11px] text-[#fde68a]">
              <p className="flex items-center gap-1.5 font-bold">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-sol-gold" />
                {sharedDeduped.length} shared route{sharedDeduped.length === 1 ? "" : "s"} merged ·{" "}
                {totalDupesRemoved} dupes removed
              </p>
              {sharedDeduped.length > 0 && (
                <p className="mt-1 text-[10px] leading-snug text-[#fde68a]/85">
                  {sharedDeduped
                    .map((dd) => `${dd.folder} (${dd.skippedFor} → kept from ${dd.alreadyIncludedBy})`)
                    .join(" · ")}
                </p>
              )}
            </div>
          )}

          {/* Est. Runtime Delay & Primogems (Beta) */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[9.5px]">
            <label className="flex items-center gap-1.5 text-sol-mist">
              <Clock className="h-3 w-3 text-sol-gold" />
              <span>Delay</span>
              <input
                type="number"
                min="0.1"
                max="20"
                step="0.1"
                value={delaySec}
                onChange={(e) => setDelaySec(e.target.value)}
                aria-label="Seconds per waypoint delay"
                className="w-12 rounded border border-white/15 bg-black/50 px-1 py-0.5 text-center text-[10px] text-sol-ink focus:border-sol-gold focus:outline-none"
              />
              <span>s/pt</span>
              <span className="ml-1 font-semibold text-sol-gold">~{estMinutes}m</span>
            </label>

            {estPrimogems > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full border border-sol-crimson/35 bg-sol-crimson/15 px-2 py-0.5 text-[9px] font-bold text-sol-rose">
                Est. ~{estPrimogems.toLocaleString("en-US")} Primos
                <span className="rounded bg-black/35 px-1 text-[7.5px] uppercase text-sol-gold">Beta</span>
              </span>
            )}
          </div>

          {/* Start from Point # Stepper */}
          <div className="mb-2.5 flex items-center gap-2 rounded-[10px] border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-sol-mist">
              Start from Point #
            </span>
            <div className="ml-auto flex items-center gap-1">
              <button
                type="button"
                disabled={totalPoints === 0}
                onClick={() => onStartPoint(Math.max(1, clampedStart - 1))}
                aria-label="Previous queue start point"
                className="grid h-6 w-6 place-items-center rounded border border-white/10 text-sol-mist transition-colors hover:border-sol-gold/50 hover:text-sol-ink disabled:opacity-35"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-[30px] rounded border border-sol-gold/35 bg-sol-gold/[0.08] py-0.5 text-center font-mono text-[11px] font-semibold tabular-nums text-sol-gold">
                {totalPoints === 0 ? 0 : clampedStart}
              </span>
              <button
                type="button"
                disabled={totalPoints === 0}
                onClick={() => onStartPoint(Math.min(Math.max(1, totalPoints), clampedStart + 1))}
                aria-label="Next queue start point"
                className="grid h-6 w-6 place-items-center rounded border border-white/10 text-sol-mist transition-colors hover:border-sol-gold/50 hover:text-sol-ink disabled:opacity-35"
              >
                <Plus className="h-3 w-3" />
              </button>
              <span className="ml-0.5 font-mono text-[9.5px] tabular-nums text-sol-mist/75">/ {totalPoints}</span>
            </div>
          </div>

          {/* Teyvat Interactive Map */}
          <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-sol-mist">
            <span className="truncate">Teyvat Map · {visiblePoints.length} pts</span>
            <span className="flex shrink-0 items-center gap-1">
              <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[9.5px] font-semibold normal-case tabular-nums text-sol-gold">
                {zoomMultiplier.toFixed(1)}x
              </span>
              <button
                type="button"
                onClick={() => mapRef.current?.fitRoute()}
                className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[9px] transition-colors hover:border-sol-gold/45 hover:text-sol-ink"
              >
                Fit
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[9px] transition-colors hover:border-sol-gold/45 hover:text-sol-ink"
              >
                Reset
              </button>
            </span>
          </div>

          <div className="mt-1.5">
            <InspectorMap
              ref={mapRef}
              fullPoints={fullOrdered}
              visiblePoints={visiblePoints}
              startPoint={clampedStart}
              smoothRoute={smoothRoute}
              crossings={metrics.crossings}
              fitKey={fitKey}
              drawerOpen
              onZoomChange={setZoom}
            />
          </div>

          {regionChips.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {regionChips.map((chip) => {
                const on = !chip.excluded;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => onToggleRegion(chip.id)}
                    aria-pressed={on}
                    className={`flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] transition-colors ${
                      on
                        ? "border-sol-live/40 bg-sol-live/12 text-sol-live"
                        : "border-[#f87171]/40 bg-[#f87171]/12 text-[#f87171] line-through"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: on ? "#34d399" : "#f87171" }} />
                    {chip.label}
                    <span className="text-[8.5px] opacity-80">{chip.count}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Merged Route Stack Preview */}
          {segments.length > 0 && (
            <div className="mt-3 space-y-1.5">
              {segments.map((seg) => (
                <div
                  key={seg.key}
                  className="flex items-center gap-2.5 rounded-[10px] border border-sol-gold/15 bg-white/[0.03] px-2.5 py-2"
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: seg.color, border: "1px solid #09070e" }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11.5px] font-semibold text-sol-ink/95">{seg.name}</p>
                    <p className="truncate font-mono text-[8.5px] text-sol-mist/75">
                      {seg.source} · {seg.requestedBy}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[9.5px] font-bold tabular-nums text-sol-gold">
                    {segments.length > 1 ? `Point${seg.from} → Point${seg.to}` : `${seg.points} pts`}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Live Export Structure Preview */}
          <div className="mt-3 rounded-[10px] border border-white/[0.08] bg-black/30 px-3 py-2 font-mono text-[10px] text-sol-mist">
            <span className="font-semibold uppercase tracking-[0.1em] text-sol-gold/90">Output:</span>{" "}
            <span className="text-sol-ink/85">{exportPreviewText}</span>
          </div>

          {/* Footer Controls */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!queue.length}
              onClick={onClearQueue}
              className="rounded-full border border-white/[0.12] bg-white/[0.05] px-3.5 py-2.5 text-[12px] font-semibold text-sol-mist transition-colors hover:border-sol-crimson/60 hover:text-sol-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear Queue
            </button>
            <button
              type="button"
              disabled={!canBuild}
              onClick={handleBuild}
              className="cta-grad flex-1 rounded-full px-4 py-2.5 text-[12px] font-bold text-white shadow-[0_6px_18px_rgba(239,68,84,0.35)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {exporter === "antiaddict"
                ? "Build AntiAddict Folders"
                : exporter === "slash"
                  ? "Swap Slash solstice.json"
                  : "Swap Unicore waypoints.json"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
