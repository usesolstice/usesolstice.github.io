import { useState } from "react";
import { ArrowLeft, BookOpen, Check, Compass, Crosshair, ExternalLink, Info, LayoutGrid, PlayCircle, Search, Star, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { PUZZLE_GUIDES, PUZZLE_REGIONS } from "@/lib/solstice-puzzles-data";

const FILTER_MAP = {
  characters: [
    { id: "all", label: "All" },
    { id: "favorites", label: "Favorites" },
    { id: "today", label: "Ascension Today" },
    { id: "five", label: "5★" },
    { id: "four", label: "4★" },
    { id: "pyro", label: "Pyro" },
    { id: "hydro", label: "Hydro" },
    { id: "cryo", label: "Cryo" },
    { id: "electro", label: "Electro" },
    { id: "dendro", label: "Dendro" },
    { id: "v73", label: "v7.3" },
  ],
  weapons: [
    { id: "all", label: "All" },
    { id: "favorites", label: "Favorites" },
    { id: "today", label: "Ascension Today" },
    { id: "five", label: "5★" },
    { id: "four", label: "4★" },
    { id: "bow", label: "Bow" },
    { id: "catalyst", label: "Catalyst" },
    { id: "claymore", label: "Claymore" },
    { id: "polearm", label: "Polearm" },
    { id: "sword", label: "Sword" },
    { id: "v73", label: "v7.3" },
  ],
  enemies: [
    { id: "all", label: "All" },
    { id: "boss", label: "Bosses (43)" },
    { id: "favorites", label: "Favorites" },
    { id: "elite", label: "Elite" },
    { id: "common", label: "Common" },
    { id: "snezhnaya", label: "Snezhnaya" },
  ],
  reroll: [
    { id: "all", label: "All" },
    { id: "favorites", label: "Favorites" },
    { id: "guide", label: "Guide" },
    { id: "aio", label: "All-in-One Maps" },
    { id: "pack", label: "Reroll Pack" },
  ],
  region: [
    { id: "all", label: "All" },
    { id: "favorites", label: "Favorites" },
    { id: "guide", label: "Guide" },
    { id: "specialties", label: "Local Specialties" },
    { id: "chests", label: "Chests" },
    { id: "oculi", label: "Oculi" },
    { id: "puzzles", label: "Puzzles" },
    { id: "teleports", label: "Teleports" },
  ],
};

const ELEMENT_RING = {
  Pyro: "shadow-[inset_0_0_0_1px_rgba(239,68,68,0.22)] hover:border-[#ef4444]/75 hover:shadow-[0_10px_28px_rgba(239,68,68,0.24)]",
  Hydro: "shadow-[inset_0_0_0_1px_rgba(59,130,246,0.24)] hover:border-[#3b82f6]/75 hover:shadow-[0_10px_28px_rgba(59,130,246,0.24)]",
  Cryo: "shadow-[inset_0_0_0_1px_rgba(103,232,249,0.24)] hover:border-[#67e8f9]/75 hover:shadow-[0_10px_28px_rgba(103,232,249,0.22)]",
  Electro: "shadow-[inset_0_0_0_1px_rgba(168,85,247,0.24)] hover:border-[#a855f7]/75 hover:shadow-[0_10px_28px_rgba(168,85,247,0.24)]",
  Anemo: "shadow-[inset_0_0_0_1px_rgba(45,212,191,0.24)] hover:border-[#2dd4bf]/75 hover:shadow-[0_10px_28px_rgba(45,212,191,0.22)]",
  Geo: "shadow-[inset_0_0_0_1px_rgba(245,158,11,0.24)] hover:border-[#f59e0b]/75 hover:shadow-[0_10px_28px_rgba(245,158,11,0.22)]",
  Dendro: "shadow-[inset_0_0_0_1px_rgba(74,222,128,0.24)] hover:border-[#4ade80]/75 hover:shadow-[0_10px_28px_rgba(74,222,128,0.22)]",
};

function isDomainOpen(domainDay, serverDay) {
  if (serverDay == null || !domainDay) return false;
  if (serverDay === 0) return true;
  if (serverDay === 1 || serverDay === 4) return domainDay === 1;
  if (serverDay === 2 || serverDay === 5) return domainDay === 2;
  return domainDay === 3;
}

function ArsenalCard({ entry, mode, compact, selected, queued, favorited, onCooldown, openToday, onSelect, onToggleQueue, onToggleFavorite }) {
  const rarityCls =
    entry.rarity === 5
      ? "border-[rgba(228,190,120,0.34)]"
      : "border-[rgba(168,85,247,0.32)]";
  const elCls = mode === "characters" ? ELEMENT_RING[entry.element] || "" : "hover:border-white/25";
  const isWeaponOrEnemy = mode === "weapons" || mode === "enemies";

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-[14px] border bg-[rgba(26,20,35,0.72)] backdrop-blur-md transition-all duration-200 hover:-translate-y-[2.5px] hover:bg-[rgba(34,26,46,0.85)] ${rarityCls} ${elCls} ${
        selected ? "!border-sol-gold/70 shadow-[0_0_0_1px_rgba(228,190,120,0.35)]" : ""
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Inspect ${entry.name}`}
        className="absolute inset-0 z-0 cursor-pointer"
      />

      <span
        className={`pointer-events-none absolute left-2 top-2 z-10 rounded-[6px] border px-1.5 py-[1.5px] text-[10px] font-bold leading-none backdrop-blur ${
          entry.rarity === 5
            ? "border-[rgba(228,190,120,0.42)] bg-[rgba(10,8,16,0.84)] text-sol-gold"
            : "border-[rgba(192,132,252,0.45)] bg-[rgba(10,8,16,0.84)] text-[#d8b4fe]"
        } ${compact ? "!left-1.5 !top-1.5 !px-1 !text-[9px]" : ""}`}
      >
        {entry.rarity}★
      </span>

      <div className={`absolute right-2 top-2 z-20 flex items-center gap-1 ${compact ? "!right-1.5 !top-1.5" : ""}`}>
        {!compact && (
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={favorited ? `Unfavorite ${entry.name}` : `Favorite ${entry.name}`}
            aria-pressed={favorited}
            className={`grid h-6 w-6 place-items-center rounded-[7px] border backdrop-blur transition-all ${
              favorited
                ? "border-[rgba(251,191,36,0.5)] bg-[rgba(251,191,36,0.16)] text-[#fbbf24]"
                : "border-white/15 bg-[rgba(12,9,18,0.8)] text-sol-mist opacity-0 hover:border-sol-gold/50 hover:text-[#fbbf24] group-hover:opacity-100"
            }`}
          >
            <Star className={`h-3 w-3 ${favorited ? "fill-current" : ""}`} />
          </button>
        )}
        <button
          type="button"
          onClick={onToggleQueue}
          aria-label={queued ? `Remove ${entry.name} from queue` : `Add ${entry.name} to queue`}
          aria-pressed={queued}
          className={`grid place-items-center rounded-[8px] border font-bold backdrop-blur transition-colors ${
            compact ? "h-[22px] w-[22px] text-[12px]" : "h-7 w-7 text-[14px]"
          } ${
            queued
              ? "border-[#34d399] bg-[rgba(16,185,129,0.88)] text-[#051c14]"
              : "border-white/[0.16] bg-[rgba(12,9,18,0.82)] text-sol-ink hover:border-sol-gold/60 hover:text-sol-gold"
          }`}
        >
          {queued ? <Check className="h-3.5 w-3.5 stroke-[2.5]" /> : <span className="leading-none">+</span>}
        </button>
      </div>

      <div className="pointer-events-none relative aspect-square w-full overflow-hidden bg-[radial-gradient(circle_at_50%_35%,rgba(239,68,84,0.16),rgba(14,11,20,0.92))]">
        {entry.icon ? (
          <Image
            src={entry.icon}
            alt={entry.name}
            className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.04] ${
              isWeaponOrEnemy ? "object-contain object-center p-3" : "object-cover object-top"
            }`}
            fittingType={isWeaponOrEnemy ? "fit" : "fill"}
          />
        ) : (
          <div className="grid h-full w-full place-items-center">
            <Crosshair className="h-9 w-9 text-sol-gold/40" />
          </div>
        )}

        {entry.group === "Boss" && (
          <span
            className={`absolute bottom-2 right-2 z-10 rounded-full border border-sol-crimson/55 bg-[rgba(28,8,14,0.9)] font-mono font-bold text-sol-rose ${
              compact ? "bottom-1 right-1 px-1 py-[1px] text-[8px]" : "px-2 py-[2px] text-[9px]"
            }`}
          >
            1-WP Boss
          </span>
        )}

        {onCooldown && (
          <span
            className={`absolute bottom-2 left-2 z-10 rounded-full border border-[rgba(251,191,36,0.5)] bg-[rgba(36,24,6,0.9)] font-bold text-amber-300 ${
              compact ? "bottom-1 left-1 px-1 py-[1px] text-[8px]" : "px-2 py-[2px] text-[9.5px]"
            }`}
          >
            Done ✓
          </span>
        )}

        {openToday && !onCooldown && (
          <span
            className={`absolute bottom-2 left-2 z-10 rounded-full border border-[rgba(52,211,153,0.55)] bg-[rgba(6,32,24,0.88)] font-bold text-[#6ee7b7] ${
              compact ? "bottom-1.5 left-1.5 px-1.5 py-[1px] text-[8.5px]" : "px-2 py-[2px] text-[10px]"
            }`}
          >
            Today
          </span>
        )}
      </div>

      <div className={`pointer-events-none flex flex-col gap-[2px] ${compact ? "px-2 py-1.5" : "px-3 py-2.5"}`}>
        <p className={`truncate font-bold text-sol-ink ${compact ? "text-[11.5px]" : "text-[13px]"}`}>{entry.name}</p>
        <p className={`truncate text-sol-mist ${compact ? "text-[9.5px]" : "text-[11px]"}`}>{entry.sub}</p>
      </div>
    </div>
  );
}

function RouteListRow({ entry, selected, queued, favorited, onSelect, onToggleQueue, onToggleFavorite }) {
  const pts = entry.pointsCount ?? entry.totalPoints ?? 0;
  return (
    <div
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      className={`group grid cursor-pointer grid-cols-[50px_minmax(0,1fr)_auto] items-center gap-3.5 rounded-[14px] border px-3.5 py-2.5 backdrop-blur-md transition-all duration-150 hover:translate-x-[2px] hover:bg-[rgba(34,26,46,0.82)] ${
        selected
          ? "border-sol-gold/55 bg-[rgba(36,27,48,0.86)]"
          : "border-white/[0.08] bg-[rgba(26,20,35,0.68)] hover:border-white/[0.18]"
      }`}
    >
      <div className="grid h-[50px] w-[50px] shrink-0 place-items-center overflow-hidden rounded-[12px] border border-white/[0.13] bg-[radial-gradient(circle_at_50%_35%,rgba(245,158,11,0.16),rgba(16,12,22,0.9))] p-1.5">
        {entry.icon ? (
          <Image
            src={entry.icon}
            alt=""
            className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
            fittingType="fit"
          />
        ) : (
          <Crosshair className="h-5 w-5 text-sol-gold/60" />
        )}
      </div>

      <div className="min-w-0">
        <p className="truncate text-[14px] font-bold text-sol-ink">{entry.name}</p>
        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11.5px] text-sol-mist">
          <span className="truncate">
            {entry.kind === "reroll" ? entry.sub : `${entry.group} · ${pts.toLocaleString("en-US")} points`}
          </span>
          {entry.kind === "reroll" && (
            <span className="shrink-0 rounded-full border border-[rgba(245,158,11,0.3)] bg-[rgba(245,158,11,0.12)] px-2 py-[1px] font-mono text-[10px] font-bold text-sol-gold">
              {pts.toLocaleString("en-US")} pts
            </span>
          )}
          {entry.group === "Local Specialties" && (
            <span className="shrink-0 rounded-full border border-[rgba(52,211,153,0.36)] bg-[rgba(52,211,153,0.14)] px-2 py-[1px] text-[10px] font-bold text-sol-live">
              Built-in
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite();
          }}
          aria-label={favorited ? `Unfavorite ${entry.name}` : `Favorite ${entry.name}`}
          aria-pressed={favorited}
          className={`grid h-8 w-8 place-items-center rounded-[10px] border transition-colors ${
            favorited
              ? "border-[rgba(251,191,36,0.45)] bg-[rgba(251,191,36,0.12)] text-[#fbbf24]"
              : "border-white/[0.08] bg-white/[0.04] text-sol-mist hover:border-sol-gold/40 hover:text-[#fbbf24]"
          }`}
        >
          <Star className={`h-3.5 w-3.5 ${favorited ? "fill-current" : ""}`} />
        </button>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleQueue();
          }}
          aria-label={queued ? `Remove ${entry.name} from queue` : `Add ${entry.name} to queue`}
          aria-pressed={queued}
          className={`grid h-8 w-8 place-items-center rounded-[10px] border text-[15px] font-bold transition-colors ${
            queued
              ? "border-[rgba(52,211,153,0.48)] bg-[rgba(52,211,153,0.16)] text-sol-live"
              : "border-white/[0.08] bg-white/[0.04] text-sol-mist hover:border-[rgba(52,211,153,0.45)] hover:text-sol-live"
          }`}
        >
          {queued ? <Check className="h-4 w-4 stroke-[2.5]" /> : "+"}
        </button>

        <span className="cta-grad hidden rounded-full px-3.5 py-1.5 text-[11.5px] font-bold text-white shadow-[0_4px_14px_rgba(239,68,84,0.3)] sm:inline-flex">
          Inspect
        </span>
      </div>
    </div>
  );
}

function GuideView({ guide }) {
  if (!guide) {
    return (
      <div className="flex h-full min-h-[200px] items-center justify-center text-[13px] text-sol-mist">
        No guide available for this section yet.
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-white/[0.1] bg-[rgba(22,17,31,0.78)] p-5 backdrop-blur-md">
      <div className="flex items-start gap-3 border-b border-white/[0.08] pb-4">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[rgba(245,158,11,0.35)] bg-[rgba(245,158,11,0.12)] text-sol-gold">
          <BookOpen className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h4 className="text-[18px] font-bold text-sol-ink">{guide.title}</h4>
          <p className="mt-1 text-[12.5px] leading-relaxed text-sol-mist">{guide.subtitle}</p>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {(guide.sections || []).map((section, idx) => (
          <div
            key={section.heading || idx}
            className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4"
          >
            <p className="text-[12.5px] font-bold tracking-wide text-sol-gold">
              {idx + 1}. {section.heading}
            </p>
            <ul className="mt-2 space-y-1.5 pl-4 text-[12.5px] leading-relaxed text-sol-ink/85">
              {(section.bullets || []).map((bullet, bIdx) => (
                <li key={bIdx} className="list-disc marker:text-sol-gold/70">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const NATION_ACCENT = {
  "region-1-mondstadt": "from-[#2dd4bf]/15 border-[#2dd4bf]/25",
  "region-2-liyue": "from-[#f59e0b]/15 border-[#f59e0b]/25",
  "region-3-inazuma": "from-[#a855f7]/15 border-[#a855f7]/25",
  "region-4-sumeru": "from-[#4ade80]/15 border-[#4ade80]/25",
  "region-4a-great-red-sand": "from-[#d97706]/20 border-[#f59e0b]/35",
  "region-4b-girdle-of-the-sands": "from-[#14b8a6]/20 border-[#2dd4bf]/35",
  "region-5-fontaine": "from-[#3b82f6]/15 border-[#3b82f6]/25",
  "region-6-natlan": "from-[#ef4444]/15 border-[#ef4444]/25",
  "region-7-nod-krai": "from-[#67e8f9]/15 border-[#67e8f9]/25",
  "region-8-snezhnaya": "from-[#93c5fd]/15 border-[#93c5fd]/25",
};

const DIFFICULTY_STYLE = {
  easy: "border-sol-live/40 bg-sol-live/15 text-[#6ee7b7]",
  medium: "border-sol-gold/40 bg-sol-gold/15 text-sol-gold",
  hard: "border-sol-crimson/45 bg-sol-crimson/20 text-sol-rose",
};

function PuzzleHubView() {
  const [pRegion, setPRegion] = useState("All");
  const [pDiff, setPDiff] = useState("all");
  const [pQuery, setPQuery] = useState("");
  const [lightbox, setLightbox] = useState(null);

  const filtered = PUZZLE_GUIDES.filter((g) => {
    if (pRegion !== "All" && g.region !== pRegion) return false;
    if (pDiff !== "all" && g.difficulty !== pDiff) return false;
    const q = pQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      g.title.toLowerCase().includes(q) ||
      g.region.toLowerCase().includes(q) ||
      (g.summary || "").toLowerCase().includes(q) ||
      (g.tags || []).some((tag) => tag.toLowerCase().includes(q))
    );
  });

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-1.5 rounded-[14px] border border-white/[0.08] bg-[rgba(14,11,20,0.72)] p-1.5">
        {PUZZLE_REGIONS.map((reg) => {
          const active = pRegion === reg;
          return (
            <button
              key={reg}
              type="button"
              onClick={() => setPRegion(reg)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
                active ? "cta-grad text-white shadow-[0_2px_10px_rgba(225,29,72,0.4)]" : "text-sol-mist hover:text-sol-ink"
              }`}
            >
              {reg}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-[180px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-sol-mist" />
          <input
            value={pQuery}
            onChange={(e) => setPQuery(e.target.value)}
            placeholder="Search 41 Wiki-verified puzzles..."
            aria-label="Search puzzle guides"
            className="w-full rounded-[10px] border border-white/[0.09] bg-[rgba(17,13,24,0.76)] py-1.5 pl-8 pr-3 text-[12.5px] text-sol-ink placeholder:text-sol-mist/70 focus:border-sol-crimson focus:outline-none"
          />
        </label>
        <div className="flex items-center gap-1 rounded-[10px] border border-white/[0.08] bg-black/30 p-0.5">
          {["all", "easy", "medium", "hard"].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setPDiff(d)}
              className={`rounded-[8px] px-2.5 py-1 text-[10.5px] font-semibold capitalize transition-colors ${
                pDiff === d ? "bg-sol-crimson/25 text-sol-rose" : "text-sol-mist hover:text-sol-ink"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-sol-mist">{filtered.length} guides</span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {filtered.map((guide) => (
          <div
            key={guide.id}
            className="flex flex-col overflow-hidden rounded-[14px] border border-white/[0.09] bg-[rgba(22,15,25,0.82)] transition-colors hover:border-sol-gold/35"
          >
            <button
              type="button"
              onClick={() => setLightbox(guide)}
              className="group relative aspect-[16/9] w-full overflow-hidden bg-black/50 text-left"
              aria-label={`Zoom preview for ${guide.title}`}
            >
              {guide.image ? (
                <Image
                  src={guide.image}
                  alt={guide.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fittingType="fill"
                />
              ) : null}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute left-2 top-2 flex items-center gap-1.5">
                <span className="rounded bg-black/75 px-2 py-0.5 font-mono text-[9px] font-semibold text-sol-gold">
                  {guide.region}
                </span>
                <span className={`rounded border px-2 py-0.5 font-mono text-[9px] font-bold capitalize ${DIFFICULTY_STYLE[guide.difficulty] || DIFFICULTY_STYLE.medium}`}>
                  {guide.difficulty}
                </span>
              </div>
              <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[8.5px] text-white/80">
                Click to zoom
              </span>
            </button>

            <div className="flex flex-1 flex-col p-3.5">
              <h4 className="text-[14px] font-bold text-sol-ink">{guide.title}</h4>
              <p className="mt-1 text-[11.5px] leading-relaxed text-sol-mist">{guide.summary}</p>

              {guide.steps?.length > 0 && (
                <ul className="mt-2.5 space-y-1 border-t border-white/[0.06] pt-2 text-[11px] text-sol-ink/85">
                  {guide.steps.slice(0, 3).map((step, i) => (
                    <li key={i} className="flex gap-1.5">
                      <span className="shrink-0 font-mono text-[10px] font-bold text-sol-gold">{i + 1}.</span>
                      <span className="leading-snug">{typeof step === "string" ? step : step.text || step.title || JSON.stringify(step)}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                <span className="inline-flex items-center gap-1 rounded-full border border-sol-live/35 bg-sol-live/12 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#6ee7b7]">
                  <Compass className="h-3 w-3" /> {guide.routeCount} TP link{guide.routeCount === 1 ? "" : "s"}
                </span>
                {guide.youtube && (
                  <a
                    href={guide.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-sol-crimson/35 bg-sol-crimson/12 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-sol-rose transition-colors hover:border-sol-rose hover:bg-sol-crimson/25"
                  >
                    <PlayCircle className="h-3 w-3" /> YouTube (Beta)
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl overflow-hidden rounded-2xl border border-sol-gold/30 bg-[#130d15] p-3 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close zoom preview"
              className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-black/75 text-white hover:border-sol-rose"
            >
              <X className="h-4 w-4" />
            </button>
            <img src={lightbox.image} alt={lightbox.title} className="max-h-[70vh] w-full rounded-xl object-contain" />
            <p className="mt-2.5 px-1 text-[13px] font-bold text-sol-ink">{lightbox.title}</p>
            <p className="px-1 text-[11px] text-sol-mist">{lightbox.region} · {lightbox.difficulty}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AppStage({
  mode,
  title,
  emblem,
  indexed,
  region,
  onSelectParent,
  onSelectChild,
  items,
  filter,
  onFilter,
  search,
  onSearch,
  searchRef,
  compact,
  onToggleCompact,
  sortBy,
  onSort,
  selectedId,
  onSelect,
  queue,
  onToggleQueue,
  favorites,
  onToggleFavorite,
  doneCooldowns = {},
  serverDay,
  guide,
}) {
  const filters = FILTER_MAP[mode] || FILTER_MAP.characters;
  const isListMode = mode === "reroll" || mode === "region";
  const isPuzzles = mode === "puzzles";
  const isGuide = filter === "guide";
  const regionTone = region ? NATION_ACCENT[region.id] || "from-sol-crimson/10 border-white/[0.08]" : "";

  return (
    <div className="sol-scroll flex min-w-0 flex-1 flex-col overflow-y-auto px-4 pb-8 pt-5 sm:px-6">
      {/* .stage-hero / Teyvat Expedition Atlas banner */}
      <div
        className={`mb-4 flex flex-wrap items-center justify-between gap-3 ${
          region ? `rounded-2xl border bg-gradient-to-r to-transparent p-3.5 ${regionTone}` : ""
        }`}
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="grid h-[58px] w-[58px] shrink-0 place-items-center overflow-hidden rounded-[15px] border border-[rgba(245,158,11,0.34)] bg-[linear-gradient(135deg,rgba(239,68,84,0.18),rgba(245,158,11,0.16))] p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.32)]">
            {emblem ? (
              <Image src={emblem} alt="" className="h-full w-full object-contain" fittingType="fit" />
            ) : (
              <Crosshair className="h-7 w-7 text-sol-gold" />
            )}
          </div>

          <div className="min-w-0">
            {region?.parentId && (
              <button
                type="button"
                onClick={() => onSelectParent(region.parentId)}
                className="mb-0.5 inline-flex items-center gap-1 text-[11.5px] font-bold tracking-[0.03em] text-sol-gold hover:underline"
              >
                <ArrowLeft className="h-3 w-3" />
                {region.parentName}
              </button>
            )}
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="bg-gradient-to-r from-white to-[#e4be78] bg-clip-text text-[23px] font-bold leading-tight tracking-[-0.02em] text-transparent sm:text-[26px]">
                {title}
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full border border-[rgba(245,158,11,0.34)] bg-[rgba(245,158,11,0.14)] px-2.5 py-[3px] text-[11px] font-bold text-sol-gold">
                <Check className="h-3 w-3 stroke-[2.5]" />
                Smart Stack
              </span>
            </div>
            <p className="mt-1 text-[12.5px] text-sol-mist">
              {isPuzzles
                ? "41 Wiki-verified guides · 80 verified TP links · Click any preview image to zoom"
                : `${indexed} entries · Click + to add to Farming Queue`}
            </p>
            {region?.children?.length > 0 && (
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                {region.children.map((child) => (
                  <button
                    key={child.id}
                    type="button"
                    onClick={() => onSelectChild?.(child)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-sol-gold/30 bg-black/35 px-2.5 py-1 font-mono text-[10px] font-semibold text-sol-gold transition-colors hover:border-sol-gold hover:bg-sol-gold/15"
                  >
                    <Compass className="h-3 w-3" />
                    {child.name}
                    <span className="rounded-full bg-white/10 px-1.5 text-[9px] text-sol-ink/85">{child.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reroll Custom-Queue Disclaimer (v5.9.0) */}
      {mode === "reroll" && (
        <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-sol-gold/25 bg-sol-gold/[0.06] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-sol-ink/85">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sol-gold" />
          <p>
            <strong className="text-sol-gold">Pro tip:</strong> For full control over chests, oculi, and quests, build your own reroll run by queuing individual routes straight from the <strong className="text-sol-ink">Regions</strong> tab. Primogem estimates are in <span className="rounded bg-sol-crimson/20 px-1 py-0.5 font-mono text-[9px] font-bold uppercase text-sol-rose">Beta</span>.
          </p>
        </div>
      )}

      {/* Category-specific filter pill dock */}
      {!isPuzzles && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap gap-1 rounded-[16px] border border-white/[0.08] bg-[rgba(14,11,20,0.72)] p-1">
            {filters.map((entry) => {
              const active = filter === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onFilter(entry.id)}
                  className={`rounded-full px-3 py-[5.5px] text-[11.5px] font-semibold transition-all duration-150 ${
                    active
                      ? "cta-grad text-white shadow-[0_3px_14px_rgba(225,29,72,0.38)]"
                      : "text-sol-mist hover:text-sol-ink"
                  }`}
                >
                  {entry.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Full-width Search Bar + Compact Toggle + Sort Dropdown */}
      {!isGuide && !isPuzzles && (
        <div className="mb-4 flex flex-wrap items-center gap-2.5">
          <label className="relative min-w-[180px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sol-mist" />
            <input
              ref={searchRef}
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              placeholder={`Search ${title}... (/)`}
              aria-label={`Search ${title}`}
              className="w-full rounded-[12px] border border-white/[0.09] bg-[rgba(17,13,24,0.74)] py-2 pl-9 pr-3 text-[13px] text-sol-ink backdrop-blur-md transition-colors placeholder:text-sol-mist/75 focus:border-sol-crimson focus:bg-[rgba(22,16,32,0.9)] focus:outline-none"
            />
          </label>

          {!isListMode && (
            <button
              type="button"
              onClick={onToggleCompact}
              aria-pressed={compact}
              className={`inline-flex h-[38px] items-center gap-1.5 rounded-[11px] border px-3 text-[12px] font-semibold transition-colors ${
                compact
                  ? "border-sol-crimson bg-sol-crimson/20 text-sol-gold"
                  : "border-white/[0.09] bg-white/[0.05] text-sol-mist hover:border-sol-crimson/60 hover:text-sol-ink"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Compact
            </button>
          )}

          <select
            value={sortBy}
            onChange={(event) => onSort(event.target.value)}
            aria-label="Sort entries"
            className="h-[38px] min-w-[132px] rounded-[11px] border border-white/[0.09] bg-[rgba(17,13,24,0.82)] px-3 text-[12.5px] font-medium text-sol-ink focus:border-sol-crimson focus:outline-none"
          >
            <option value="default" className="bg-[#14101d]">Default</option>
            <option value="name-asc" className="bg-[#14101d]">Name A–Z</option>
            <option value="name-desc" className="bg-[#14101d]">Name Z–A</option>
            <option value="points-desc" className="bg-[#14101d]">Most Points</option>
            <option value="rarity-desc" className="bg-[#14101d]">Rarity</option>
          </select>
        </div>
      )}

      {/* Content body */}
      {isPuzzles ? (
        <PuzzleHubView />
      ) : isGuide ? (
        <GuideView guide={guide} />
      ) : items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-1 py-16 text-center">
          <p className="text-[13px] font-medium text-sol-ink/85">Nothing matches that filter.</p>
          <p className="font-mono text-[10px] text-sol-mist">Clear the search or pick another subtab.</p>
        </div>
      ) : isListMode ? (
        <div className="flex flex-col gap-2.5">
          {items.map((entry) => (
            <RouteListRow
              key={entry.id}
              entry={entry}
              selected={selectedId === entry.id}
              queued={queue.includes(entry.id)}
              favorited={favorites.includes(entry.id)}
              onSelect={() => onSelect(entry.id)}
              onToggleQueue={() => onToggleQueue(entry.id)}
              onToggleFavorite={() => onToggleFavorite(entry.id)}
            />
          ))}
        </div>
      ) : (
        <div
          className={
            compact
              ? "grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-2.5"
              : "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6"
          }
        >
          {items.map((entry) => (
            <ArsenalCard
              key={entry.id}
              entry={entry}
              mode={mode}
              compact={compact}
              selected={selectedId === entry.id}
              queued={queue.includes(entry.id)}
              favorited={favorites.includes(entry.id)}
              onCooldown={Boolean(doneCooldowns[`queue:${entry.id}`])}
              openToday={isDomainOpen(entry.domainDay, serverDay)}
              onSelect={() => onSelect(entry.id)}
              onToggleQueue={() => onToggleQueue(entry.id)}
              onToggleFavorite={() => onToggleFavorite(entry.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
