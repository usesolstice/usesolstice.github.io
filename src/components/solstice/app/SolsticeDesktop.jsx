import { useEffect, useMemo, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { useServerReset } from "@/lib/useServerReset";
import {
  ALL_ITEMS,
  APP_CATEGORIES,
  APP_ITEMS,
  PUZZLE_CATEGORY,
  REGION_GUIDES,
  REGION_MAP,
  REGION_ROUTES,
} from "@/lib/solstice-route-data";
import AppTopBar from "./AppTopBar";
import AppSidebar from "./AppSidebar";
import AppStage from "./AppStage";
import AppQueueView from "./AppQueueView";
import AppInspector from "./AppInspector";
import AppStatusBar from "./AppStatusBar";

const ZONES = ["asia", "eu", "na"];
const ZONE_UTC_OFFSET = { asia: 8, eu: 1, na: -5 };

function computeServerDay(zone, nowMs) {
  const offset = zone in ZONE_UTC_OFFSET ? ZONE_UTC_OFFSET[zone] : 8;
  return new Date(nowMs + (offset - 4) * 3600000).getUTCDay();
}

function isDomainOpenOnDay(domainDay, serverDay) {
  if (serverDay == null || !domainDay) return false;
  if (serverDay === 0) return true;
  if (serverDay === 1 || serverDay === 4) return domainDay === 1;
  if (serverDay === 2 || serverDay === 5) return domainDay === 2;
  return domainDay === 3;
}

const SHELL_BG_STYLE = {
  background:
    "radial-gradient(640px 420px at 8% 0%, rgba(225,29,72,0.22), transparent 65%), " +
    "radial-gradient(580px 420px at 96% 4%, rgba(126,34,92,0.16), transparent 65%), " +
    "radial-gradient(680px 380px at 50% 100%, rgba(217,119,6,0.08), transparent 70%), #09060a",
};

const REGION_GROUP_MATCH = {
  specialties: (g) => /local specialt/i.test(g || ""),
  chests: (g) => /chest/i.test(g || ""),
  oculi: (g) => /ocul/i.test(g || ""),
  puzzles: (g) => /puzzle/i.test(g || ""),
  teleports: (g) => /teleport/i.test(g || ""),
};

const INITIAL_PRESETS = [
  {
    id: "preset-v73-snezhnaya-daily",
    name: "v7.3 Snezhnaya Daily",
    targets: ["anastasya", "danica", "8-snezhnaya-local-specialties-frostfairy-flower"],
  },
  {
    id: "preset-v73-weapons-flockingweed",
    name: "v7.3 Weapons & Flockingweed",
    targets: ["silverdawn", "torrents-of-spring", "8-snezhnaya-local-specialties-flockingweed"],
  },
];

function decodePresetCode(raw) {
  const cleaned = String(raw || "").trim();
  if (!cleaned.startsWith("SOLSTICE-PRESET:")) return null;
  const b64 = cleaned.slice("SOLSTICE-PRESET:".length).trim();
  if (!b64) return null;
  const binary = window.atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  const parsed = JSON.parse(new TextDecoder().decode(bytes));
  if (!parsed || !Array.isArray(parsed.t)) return null;
  const validTargets = parsed.t.filter((tid) => typeof tid === "string" && ALL_ITEMS.some((x) => x.id === tid));
  if (!validTargets.length) return null;
  return {
    name: typeof parsed.n === "string" && parsed.n.trim() ? parsed.n.trim().slice(0, 60) : "Imported Preset",
    targets: validTargets,
  };
}

export default function SolsticeDesktop() {
  const clocks = useServerReset();
  const [zone, setZone] = useState("asia");
  const [serverDay, setServerDay] = useState(null);
  const [category, setCategory] = useState("characters");
  const [region, setRegion] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [compact, setCompact] = useState(false);
  const [sortBy, setSortBy] = useState("default");
  const [favorites, setFavorites] = useState(() => [
    "anastasya",
    "danica",
    "8-snezhnaya-local-specialties-frostfairy-flower",
  ]);
  const [queue, setQueue] = useState(["anastasya", "danica", "silverdawn"]);
  const [queueStartPoint, setQueueStartPoint] = useState(1);
  const [queueExcludedRegions, setQueueExcludedRegions] = useState([]);
  const [presets, setPresets] = useState(INITIAL_PRESETS);
  const [selectedId, setSelectedId] = useState("anastasya");
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [startPoint, setStartPoint] = useState(1);
  const [have, setHave] = useState({});
  const [skippedMaterials, setSkippedMaterials] = useState({});
  const [doneCooldowns, setDoneCooldowns] = useState({});
  const [excludedRegions, setExcludedRegions] = useState([]);
  const [exporter, setExporter] = useState("antiaddict");
  const [smartStack, setSmartStack] = useState(true);
  const [smoothRoute, setSmoothRoute] = useState(true);
  const [toast, setToast] = useState(null);

  const searchRef = useRef(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    setServerDay(computeServerDay(zone, Date.now()));
  }, [zone]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = event.target?.tagName?.toLowerCase();
      const inField = tag === "input" || tag === "textarea" || tag === "select" || event.target?.isContentEditable;
      if (event.key === "Escape") {
        if (inspectorOpen) setInspectorOpen(false);
        else if (mobileNavOpen) setMobileNavOpen(false);
        return;
      }
      if (event.key === "/" && !inField && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectorOpen, mobileNavOpen]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  };

  const selected = useMemo(
    () => ALL_ITEMS.find((entry) => entry.id === selectedId) || ALL_ITEMS[0],
    [selectedId],
  );

  const categoryMeta = APP_CATEGORIES.find((entry) => entry.id === category);
  const isQueueView = category === "queue" && !region;
  const activeMode = region ? "region" : category;
  const activeGuide = region ? REGION_GUIDES[region.id] : category === "reroll" ? REGION_GUIDES.reroll : null;

  const baseItems = useMemo(() => {
    if (region) return REGION_ROUTES[region.id] || [];
    return APP_ITEMS[category] || [];
  }, [category, region]);

  const items = useMemo(() => {
    if (filter === "guide") return [];
    const query = search.trim().toLowerCase();
    const filtered = baseItems
      .filter((entry) => {
        if (filter === "all") return true;
        if (filter === "favorites") return favorites.includes(entry.id);
        if (filter === "today") return isDomainOpenOnDay(entry.domainDay, serverDay);
        if (filter === "five") return entry.rarity === 5;
        if (filter === "four") return entry.rarity === 4;
        if (filter === "v73") return entry.version === "v7.3";

        if (activeMode === "characters") {
          return (entry.element || "").toLowerCase() === filter;
        }
        if (activeMode === "weapons") {
          return (entry.type || "").toLowerCase() === filter;
        }
        if (activeMode === "enemies") {
          if (filter === "boss") return entry.group === "Boss";
          if (filter === "elite") return entry.group === "Elite";
          if (filter === "common") return entry.group === "Common";
          if (filter === "snezhnaya") {
            return /snezhnaya|novokitezhgrad/i.test(entry.regionTag || "");
          }
          return true;
        }
        if (activeMode === "reroll") {
          if (filter === "aio") return entry.group === "All-in-One Maps";
          if (filter === "pack") return entry.group === "Reroll Pack";
          return true;
        }
        if (activeMode === "region" && REGION_GROUP_MATCH[filter]) {
          return REGION_GROUP_MATCH[filter](entry.group);
        }
        return true;
      })
      .filter((entry) => {
        if (!query) return true;
        return (
          entry.name.toLowerCase().includes(query) ||
          (entry.sub || "").toLowerCase().includes(query) ||
          (entry.group || "").toLowerCase().includes(query)
        );
      });

    if (sortBy === "default") return filtered;
    const copy = [...filtered];
    if (sortBy === "name-asc") copy.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === "name-desc") copy.sort((a, b) => b.name.localeCompare(a.name));
    else if (sortBy === "points-desc") copy.sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0));
    else if (sortBy === "rarity-desc") copy.sort((a, b) => (b.rarity || 0) - (a.rarity || 0) || a.name.localeCompare(b.name));
    return copy;
  }, [activeMode, baseItems, favorites, filter, search, serverDay, sortBy]);

  const pickCategory = (id) => {
    setCategory(id);
    setRegion(null);
    setFilter("all");
    setSearch("");
    setStartPoint(1);
    if (id === "queue") setInspectorOpen(false);
  };

  const openQueueView = () => {
    setCategory("queue");
    setRegion(null);
    setInspectorOpen(false);
    setMobileNavOpen(false);
  };

  const moveQueueItem = (index, delta) => {
    setQueue((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.length) return prev;
      const next = prev.slice();
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
    setQueueStartPoint(1);
  };

  const removeQueueItem = (index) => {
    setQueue((prev) => {
      const removedId = prev[index];
      const removed = ALL_ITEMS.find((x) => x.id === removedId);
      if (removed) notify(`${removed.name} removed · ${prev.length - 1} in queue`);
      return prev.filter((_, i) => i !== index);
    });
    setQueueStartPoint(1);
  };

  const addQueueItem = (id) => {
    const entry = ALL_ITEMS.find((x) => x.id === id);
    setQueue((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      notify(`${entry?.name || id} queued · ${next.length} in queue`);
      return next;
    });
    setQueueStartPoint(1);
  };

  const clearQueue = () => {
    setQueue([]);
    setQueueStartPoint(1);
    setQueueExcludedRegions([]);
    notify("Farming Queue cleared");
  };

  const markAllQueueDone = () => {
    if (!queue.length) return;
    const ts = Date.now();
    setDoneCooldowns((prev) => {
      const next = { ...prev };
      for (const id of queue) {
        next[`queue:${id}`] = ts;
      }
      return next;
    });
    notify(`Marked ${queue.length} queued target${queue.length === 1 ? "" : "s"} done · Wiki respawn timers synced`);
  };

  const savePreset = (name) => {
    if (!queue.length) return "";
    const finalName = name || `Daily Preset #${presets.length + 1}`;
    const created = { id: `preset-${Date.now()}`, name: finalName, targets: [...queue] };
    setPresets((prev) => [created, ...prev]);
    notify(`Saved preset "${finalName}" (${queue.length} targets)`);
    return finalName;
  };

  const loadPreset = (preset) => {
    setQueue([...preset.targets]);
    setQueueStartPoint(1);
    setQueueExcludedRegions([]);
    notify(`Loaded preset "${preset.name}" · ${preset.targets.length} targets`);
  };

  const deletePreset = (id) => {
    setPresets((prev) => prev.filter((p) => p.id !== id));
    notify("Preset removed");
  };

  const importPresetCode = (raw) => {
    try {
      const decoded = decodePresetCode(raw);
      if (!decoded) {
        notify("Invalid SOLSTICE-PRESET: code");
        return false;
      }
      const created = { id: `preset-${Date.now()}`, name: decoded.name, targets: decoded.targets };
      setPresets((prev) => [created, ...prev]);
      notify(`Imported preset "${decoded.name}" (${decoded.targets.length} targets)`);
      return true;
    } catch {
      notify("Invalid SOLSTICE-PRESET: code");
      return false;
    }
  };

  const toggleQueueRegion = (id) => {
    setQueueExcludedRegions((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));
    setQueueStartPoint(1);
  };

  const pickRegion = (entry) => {
    const resolved = REGION_MAP[entry.id] || entry;
    setRegion(resolved);
    setFilter("all");
    setSearch("");
    setStartPoint(1);
    notify(`${resolved.name} route pack loaded · sceneId stamped`);
  };

  const selectItem = (id) => {
    setSelectedId(id);
    setInspectorOpen(true);
    setStartPoint(1);
    setExcludedRegions([]);
  };

  const toggleFavorite = (id) => {
    const entry = ALL_ITEMS.find((item) => item.id === id);
    const exists = favorites.includes(id);
    setFavorites((prev) => (exists ? prev.filter((value) => value !== id) : [...prev, id]));
    if (entry) {
      notify(exists ? `${entry.name} removed from Favorites` : `${entry.name} added to Favorites`);
    }
  };

  const toggleQueue = (id) => {
    const entry = ALL_ITEMS.find((item) => item.id === id);
    const queued = queue.includes(id);
    const next = queued ? queue.filter((value) => value !== id) : [...queue, id];
    setQueue(next);
    notify(
      queued
        ? `${entry?.name || "Route"} removed · ${next.length} in queue`
        : `${entry?.name || "Route"} queued · ${next.length} in queue`,
    );
  };

  const toggleRegion = (id) => {
    setExcludedRegions((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));
    setStartPoint(1);
  };

  const toggleSkipMaterial = (key) => {
    setSkippedMaterials((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const markSpecialtyDone = (key, need, materialName) => {
    const isDone = Boolean(doneCooldowns[key]);
    if (isDone) {
      setDoneCooldowns((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
      setHave((prev) => ({ ...prev, [key]: "0" }));
      notify(`${materialName} reset · cooldown cleared`);
      return;
    }
    setHave((prev) => ({ ...prev, [key]: String(need) }));
    setDoneCooldowns((prev) => ({ ...prev, [key]: Date.now() }));
    notify(`${materialName} marked done · 48h respawn timer set`);
  };

  const resetRoute = () => {
    setStartPoint(1);
    setExcludedRegions([]);
    notify("Route reset · all regions included");
  };

  const isPuzzleView = category === "puzzles" && !region;
  const stageTitle = region
    ? region.name
    : isQueueView
      ? "Farming Queue"
      : isPuzzleView
        ? PUZZLE_CATEGORY.label
        : categoryMeta?.label || "Characters";
  const stageEmblem = region
    ? region.emblem
    : isPuzzleView
      ? PUZZLE_CATEGORY.emblem
      : categoryMeta?.emblem;
  const stageIndexed = region
    ? region.count
    : isQueueView
      ? queue.length
      : isPuzzleView
        ? PUZZLE_CATEGORY.count
        : categoryMeta?.count ?? 0;

  return (
    <div
      style={SHELL_BG_STYLE}
      className="relative overflow-hidden rounded-2xl border border-white/[0.09] shadow-[0_40px_120px_-50px_rgba(0,0,0,1)]"
    >
      <AppTopBar
        clocks={clocks}
        zone={zone}
        onCycleZone={() => setZone(ZONES[(ZONES.indexOf(zone) + 1) % ZONES.length])}
        onSearch={() => searchRef.current?.focus()}
        onSchedule={() => notify("Daily schedule synced · next run at server reset")}
        onQueue={openQueueView}
        queueCount={queue.length}
        queueActive={isQueueView}
      />

      {/* Mobile/tablet sidebar switcher (hidden on desktop lg+) */}
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-[rgba(15,12,22,0.72)] px-2.5 py-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileNavOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.05] px-2.5 py-1.5 text-[12px] font-semibold text-sol-ink transition-colors hover:border-sol-gold/40"
        >
          <Menu className="h-3.5 w-3.5 text-sol-gold" />
          <span className="truncate">{stageTitle}</span>
          <span className="rounded-full bg-white/10 px-1.5 py-[1px] font-mono text-[9.5px] text-sol-mist">
            {stageIndexed}
          </span>
        </button>
        <span className="ml-auto flex items-center gap-2">
          <span className="hidden truncate font-mono text-[9px] uppercase tracking-[0.14em] text-sol-mist/75 sm:inline">
            {region ? "Region Pack" : isQueueView ? "Queue" : "Arsenal"}
          </span>
          {!inspectorOpen && !isQueueView && (
            <button
              type="button"
              onClick={() => setInspectorOpen(true)}
              className="rounded-md border border-sol-gold/35 bg-[rgba(16,12,24,0.86)] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-sol-gold transition-colors hover:border-sol-gold/65 hover:text-sol-ink"
            >
              Inspector
            </button>
          )}
        </span>
      </div>

      {/* Main 2-column Solstice Workspace */}
      <div className="relative flex h-[620px] sm:h-[660px] lg:grid lg:h-[710px] lg:grid-cols-[236px_minmax(0,1fr)]">
        <AppSidebar
          category={category}
          onCategory={pickCategory}
          region={region}
          onRegion={pickRegion}
          queueCount={queue.length}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        {isQueueView ? (
          <AppQueueView
            queue={queue}
            onMoveItem={moveQueueItem}
            onRemoveItem={removeQueueItem}
            onAddItem={addQueueItem}
            onClearQueue={clearQueue}
            onMarkAllDone={markAllQueueDone}
            doneCooldowns={doneCooldowns}
            presets={presets}
            onSavePreset={savePreset}
            onLoadPreset={loadPreset}
            onDeletePreset={deletePreset}
            onImportPreset={importPresetCode}
            exporter={exporter}
            smartStack={smartStack}
            smoothRoute={smoothRoute}
            startPoint={queueStartPoint}
            onStartPoint={setQueueStartPoint}
            excludedRegions={queueExcludedRegions}
            onToggleRegion={toggleQueueRegion}
            onResetRegions={() => {
              setQueueExcludedRegions([]);
              setQueueStartPoint(1);
              notify("Queue map reset · all regions included");
            }}
            onNotify={notify}
          />
        ) : (
          <AppStage
            mode={activeMode}
            title={stageTitle}
            emblem={stageEmblem}
            indexed={stageIndexed}
            region={region}
            onSelectParent={(parentId) => {
              const p = REGION_MAP[parentId];
              if (p) pickRegion(p);
            }}
            onSelectChild={(child) => pickRegion(child)}
            items={items}
            filter={filter}
            onFilter={setFilter}
            search={search}
            onSearch={setSearch}
            searchRef={searchRef}
            compact={compact}
            onToggleCompact={() => setCompact((v) => !v)}
            sortBy={sortBy}
            onSort={setSortBy}
            selectedId={selectedId}
            onSelect={selectItem}
            queue={queue}
            onToggleQueue={toggleQueue}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            doneCooldowns={doneCooldowns}
            serverDay={serverDay}
            guide={activeGuide}
          />
        )}

        {/* Overlay Slide-Over Inspector Drawer Backdrop */}
        <div
          aria-hidden="true"
          onClick={() => setInspectorOpen(false)}
          className={`absolute inset-0 z-20 bg-[rgba(5,4,9,0.52)] backdrop-blur-[3px] transition-opacity duration-300 ${
            inspectorOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />

        {/* Overlay Slide-Over Inspector Drawer (420px, never squishes stage cards) */}
        <div
          className={`absolute inset-y-0 right-0 z-30 w-[420px] max-w-[94%] border-l border-white/[0.12] bg-[rgba(18,14,26,0.96)] shadow-[-24px_0_60px_rgba(0,0,0,0.65)] backdrop-blur-2xl transition-transform duration-300 ease-out ${
            inspectorOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
          }`}
        >
          <AppInspector
            item={selected}
            drawerOpen={inspectorOpen}
            onClose={() => setInspectorOpen(false)}
            startPoint={startPoint}
            onStartPoint={setStartPoint}
            excludedRegions={excludedRegions}
            onToggleRegion={toggleRegion}
            smoothRoute={smoothRoute}
            smartStack={smartStack}
            have={have}
            onHave={(key, value) => setHave((prev) => ({ ...prev, [key]: value }))}
            skippedMaterials={skippedMaterials}
            onToggleSkip={toggleSkipMaterial}
            doneCooldowns={doneCooldowns}
            onMarkDone={markSpecialtyDone}
            queued={queue.includes(selected.id)}
            onToggleQueue={() => toggleQueue(selected.id)}
            favorited={favorites.includes(selected.id)}
            onToggleFavorite={() => toggleFavorite(selected.id)}
            onReset={resetRoute}
          />
        </div>

        {!inspectorOpen && !isQueueView && (
          <button
            type="button"
            onClick={() => setInspectorOpen(true)}
            className="absolute right-3 top-3 z-10 hidden rounded-lg border border-sol-gold/35 bg-[rgba(16,12,24,0.86)] px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-sol-gold shadow-lg backdrop-blur transition-colors hover:border-sol-gold/65 hover:text-sol-ink lg:inline-flex"
          >
            Inspector
          </button>
        )}
      </div>

      <AppStatusBar
        exporter={exporter}
        onExporter={setExporter}
        smartStack={smartStack}
        smoothRoute={smoothRoute}
        onSmartStack={() => setSmartStack((value) => !value)}
        onSmoothRoute={() => setSmoothRoute((value) => !value)}
        onExport={() =>
          notify(
            exporter === "antiaddict"
              ? `Exported TP_1.json · sceneId 103 stamped · ${queue.length} route${queue.length === 1 ? "" : "s"}`
              : exporter === "shika"
                ? `Swapped Shika flat TP_<n>.json directly in .shikahub\\shika\\teleports (old TPs wiped · .solstice-shika.bak saved) · ${queue.length} route${queue.length === 1 ? "" : "s"}`
                : exporter === "slash"
                  ? `Swapped Slash solstice.json (sgi-teleports) · .solstice.bak saved · ${queue.length} route${queue.length === 1 ? "" : "s"}`
                  : `Exported waypoints.json · Undo backup saved · ${queue.length} route${queue.length === 1 ? "" : "s"}`,
          )
        }
      />

      <div
        aria-live="polite"
        className={`pointer-events-none absolute bottom-14 left-1/2 z-50 -translate-x-1/2 transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {toast && (
          <p className="flex items-center gap-2 rounded-full border border-sol-gold/30 bg-[#120d1a]/95 px-3.5 py-1.5 font-mono text-[10px] text-sol-ink shadow-[0_18px_40px_-18px_rgba(0,0,0,1)] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-sol-live" />
            {toast}
          </p>
        )}
      </div>
    </div>
  );
}
