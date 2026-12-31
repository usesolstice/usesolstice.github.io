import { useState } from "react";
import { BookOpen, ChevronRight, Layers } from "lucide-react";
import { Image } from "@/components/ui/image";
import { APP_CATEGORIES, APP_REGION_TREE, PUZZLE_CATEGORY } from "@/lib/solstice-route-data";

export function SidebarContent({ category, onCategory, region, onRegion, expanded, onToggleExpand, queueCount = 0 }) {
  return (
    <div className="flex flex-col gap-0.5 px-2.5 py-3">
      <p className="px-3 pb-1 pt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-sol-mist/75">
        Arsenal &amp; Builder
      </p>

      {APP_CATEGORIES.map((entry) => {
        const active = category === entry.id && !region;
        return (
          <button
            key={entry.id}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onCategory(entry.id)}
            className={`group relative flex w-full items-center justify-between gap-2 rounded-[11px] border px-2.5 py-[7px] text-left text-[13px] font-medium transition-all duration-150 ${
              active
                ? "border-white/[0.13] bg-white/[0.08] font-semibold text-sol-ink"
                : "border-transparent bg-transparent text-sol-mist hover:translate-x-[2px] hover:bg-white/[0.05] hover:text-sol-ink"
            }`}
          >
            {active && (
              <span
                aria-hidden="true"
                className="cta-grad absolute bottom-2 left-[3px] top-2 w-[3px] rounded-full"
              />
            )}
            <span className="flex min-w-0 items-center gap-2.5">
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-[8px] border p-[2px] transition-colors ${
                  active
                    ? "border-sol-gold bg-sol-crimson/20"
                    : "border-[rgba(245,158,11,0.22)] bg-[rgba(245,158,11,0.09)] group-hover:border-[rgba(245,158,11,0.38)]"
                }`}
              >
                <Image
                  src={entry.emblem}
                  alt=""
                  className="h-full w-full object-contain drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]"
                  fittingType="fit"
                />
              </span>
              <span className="truncate">{entry.label}</span>
            </span>
            <span
              className={`shrink-0 rounded-full px-2 py-[1px] text-[11px] font-semibold tabular-nums ${
                active ? "cta-grad text-white" : "text-sol-mist/85"
              }`}
            >
              {entry.count}
            </span>
          </button>
        );
      })}

      {/* Farming Queue entry directly below Reroll */}
      {(() => {
        const active = category === "queue" && !region;
        const hasItems = queueCount > 0;
        return (
          <button
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onCategory("queue")}
            className={`group relative flex w-full items-center justify-between gap-2 rounded-[11px] border px-2.5 py-[7px] text-left text-[13px] font-medium transition-all duration-150 ${
              active
                ? "border-white/[0.13] bg-white/[0.08] font-semibold text-sol-ink"
                : "border-transparent bg-transparent text-sol-mist hover:translate-x-[2px] hover:bg-white/[0.05] hover:text-sol-ink"
            }`}
          >
            {active && (
              <span
                aria-hidden="true"
                className="cta-grad absolute bottom-2 left-[3px] top-2 w-[3px] rounded-full"
              />
            )}
            <span className="flex min-w-0 items-center gap-2.5">
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-[8px] border p-[2px] transition-colors ${
                  active
                    ? "border-sol-gold bg-sol-crimson/20 text-sol-gold"
                    : "border-[rgba(245,158,11,0.22)] bg-[rgba(245,158,11,0.09)] text-sol-gold group-hover:border-[rgba(245,158,11,0.38)]"
                }`}
              >
                <Layers className="h-4 w-4" />
              </span>
              <span className="truncate">Farming Queue</span>
            </span>
            <span
              className={`shrink-0 rounded-full px-2 py-[1px] text-[11px] font-semibold tabular-nums transition-all ${
                active
                  ? "cta-grad text-white shadow-[0_2px_10px_rgba(239,68,84,0.45)]"
                  : hasItems
                    ? "border border-sol-gold/45 bg-sol-gold/15 text-sol-gold shadow-[0_0_12px_rgba(228,190,120,0.25)]"
                    : "text-sol-mist/85"
              }`}
            >
              {queueCount}
            </span>
          </button>
        );
      })()}

      {/* Puzzle Guides Hub (Beta) directly below Farming Queue */}
      {(() => {
        const active = category === "puzzles" && !region;
        return (
          <button
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onCategory("puzzles")}
            className={`group relative flex w-full items-center justify-between gap-2 rounded-[11px] border px-2.5 py-[7px] text-left text-[13px] font-medium transition-all duration-150 ${
              active
                ? "border-white/[0.13] bg-white/[0.08] font-semibold text-sol-ink"
                : "border-transparent bg-transparent text-sol-mist hover:translate-x-[2px] hover:bg-white/[0.05] hover:text-sol-ink"
            }`}
          >
            {active && (
              <span
                aria-hidden="true"
                className="cta-grad absolute bottom-2 left-[3px] top-2 w-[3px] rounded-full"
              />
            )}
            <span className="flex min-w-0 items-center gap-2.5">
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-[8px] border p-[2px] transition-colors ${
                  active
                    ? "border-sol-gold bg-sol-crimson/20 text-sol-gold"
                    : "border-[rgba(225,29,72,0.28)] bg-[rgba(225,29,72,0.1)] text-sol-rose group-hover:border-[rgba(251,113,133,0.5)]"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
              </span>
              <span className="truncate">Puzzles</span>
              <span className="shrink-0 rounded bg-sol-crimson/20 px-1 py-[1px] font-mono text-[7.5px] font-bold uppercase tracking-[0.06em] text-sol-rose">
                Beta
              </span>
            </span>
            <span
              className={`shrink-0 rounded-full px-2 py-[1px] text-[11px] font-semibold tabular-nums ${
                active ? "cta-grad text-white" : "text-sol-mist/85"
              }`}
            >
              {PUZZLE_CATEGORY.count}
            </span>
          </button>
        );
      })()}

      <p className="mt-2 px-3 pb-1 pt-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-sol-mist/75">
        Regions &amp; Route Pack
      </p>

      {APP_REGION_TREE.map((node) => {
        const active = region?.id === node.id;
        const hasChildren = Array.isArray(node.children) && node.children.length > 0;
        const isOpen = expanded.has(node.id);

        return (
          <div key={node.id} className="flex flex-col">
            <div
              className={`group relative flex w-full items-center justify-between gap-1 rounded-[11px] border px-2.5 py-[6.5px] text-[13px] font-medium transition-all duration-150 ${
                active
                  ? "border-white/[0.13] bg-white/[0.08] font-semibold text-sol-ink"
                  : "border-transparent bg-transparent text-sol-mist hover:translate-x-[2px] hover:bg-white/[0.05] hover:text-sol-ink"
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="cta-grad absolute bottom-2 left-[3px] top-2 w-[3px] rounded-full"
                />
              )}

              <button
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => onRegion(node)}
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
              >
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-[8px] border p-[2px] transition-colors ${
                    active
                      ? "border-sol-gold bg-sol-crimson/20"
                      : "border-[rgba(245,158,11,0.22)] bg-[rgba(245,158,11,0.09)] group-hover:border-[rgba(245,158,11,0.38)]"
                  }`}
                >
                  <Image
                    src={node.emblem}
                    alt=""
                    className="h-full w-full object-contain drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]"
                    fittingType="fit"
                  />
                </span>
                <span className="truncate">{node.name}</span>
              </button>

              <span className="flex shrink-0 items-center gap-0.5">
                <span
                  className={`rounded-full px-1.5 py-[1px] text-[11px] font-semibold tabular-nums ${
                    active ? "cta-grad text-white" : "text-sol-mist/80"
                  }`}
                >
                  {node.count}
                </span>
                {hasChildren && (
                  <button
                    type="button"
                    aria-label={isOpen ? `Collapse ${node.name}` : `Expand ${node.name}`}
                    aria-expanded={isOpen}
                    onClick={(event) => {
                      event.stopPropagation();
                      onToggleExpand(node.id);
                    }}
                    className="inline-flex h-5 w-5 items-center justify-center rounded-md text-sol-gold transition-colors hover:bg-white/10"
                  >
                    <ChevronRight
                      className={`h-3 w-3 transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}
                    />
                  </button>
                )}
              </span>
            </div>

            {hasChildren && isOpen && (
              <div className="my-[2px] ml-[18px] flex flex-col gap-[2px] border-l border-[rgba(228,190,120,0.22)] pl-2.5">
                {node.children.map((child) => {
                  const childActive = region?.id === child.id;
                  return (
                    <button
                      key={child.id}
                      type="button"
                      aria-current={childActive ? "page" : undefined}
                      onClick={() => onRegion(child)}
                      className={`flex w-full items-center justify-between gap-1.5 rounded-[9px] border px-2 py-[5px] text-left text-[12px] transition-all duration-150 ${
                        childActive
                          ? "border-[rgba(245,158,11,0.42)] bg-[rgba(245,158,11,0.14)] font-bold text-sol-gold"
                          : "border-transparent bg-transparent font-medium text-sol-mist hover:translate-x-[2px] hover:bg-white/[0.05] hover:text-sol-ink"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="grid h-5 w-5 shrink-0 place-items-center overflow-hidden rounded-[6px] border border-[rgba(245,158,11,0.2)] bg-[rgba(245,158,11,0.08)] p-[2px]">
                          <Image
                            src={child.emblem}
                            alt=""
                            className="h-full w-full object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
                            fittingType="fit"
                          />
                        </span>
                        <span className="truncate">{child.name}</span>
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-1.5 py-[0.5px] text-[10.5px] font-semibold tabular-nums ${
                          childActive ? "cta-grad text-white" : "text-sol-mist/75"
                        }`}
                      >
                        {child.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function AppSidebar({ category, onCategory, region, onRegion, queueCount = 0, mobileOpen = false, onCloseMobile }) {
  const [expanded, setExpanded] = useState(() => new Set(["region-4-sumeru", "region-8-snezhnaya"]));

  const toggleExpand = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectCategory = (id) => {
    onCategory(id);
    onCloseMobile?.();
  };

  const handleSelectRegion = (node) => {
    onRegion(node);
    if (node.children?.length) {
      setExpanded((prev) => {
        const next = new Set(prev);
        next.add(node.id);
        return next;
      });
    }
    onCloseMobile?.();
  };

  return (
    <>
      <aside className="sol-scroll hidden h-full w-[236px] shrink-0 flex-col overflow-y-auto border-r border-white/[0.08] bg-[rgba(15,12,22,0.68)] backdrop-blur-[20px] lg:flex">
        <SidebarContent
          category={category}
          onCategory={handleSelectCategory}
          region={region}
          onRegion={handleSelectRegion}
          expanded={expanded}
          onToggleExpand={toggleExpand}
          queueCount={queueCount}
        />
      </aside>

      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={onCloseMobile}
          className="absolute inset-0 z-30 bg-[rgba(5,4,9,0.62)] backdrop-blur-[3px] lg:hidden"
        />
      )}

      <aside
        aria-label="Solstice navigation drawer"
        className={`sol-scroll absolute inset-y-0 left-0 z-40 flex w-[262px] max-w-[85%] flex-col overflow-y-auto border-r border-white/[0.12] bg-[rgba(15,12,22,0.96)] backdrop-blur-2xl transition-transform duration-300 ease-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "pointer-events-none -translate-x-full"
        }`}
      >
        <SidebarContent
          category={category}
          onCategory={handleSelectCategory}
          region={region}
          onRegion={handleSelectRegion}
          expanded={expanded}
          onToggleExpand={toggleExpand}
          queueCount={queueCount}
        />
      </aside>
    </>
  );
}
