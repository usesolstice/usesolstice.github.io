import { CalendarClock, Command, ListChecks } from "lucide-react";
import { Image } from "@/components/ui/image";
import { BRAND } from "@/lib/solstice-assets";
import { LINKS } from "@/lib/solstice-data";

const ZONE_LABEL = { asia: "Asia", eu: "EU", na: "NA" };

export default function AppTopBar({ clocks, zone, onCycleZone, onSearch, onSchedule, onQueue, queueCount, queueActive = false }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/[0.07] bg-[rgba(19,13,21,0.88)] px-2.5 py-2 sm:px-3">
      <div className="flex shrink-0 items-center gap-1.5">
        <Image
          src={BRAND.logo}
          alt="Solstice"
          title="Solstice v5.9.0"
          className="h-5 w-[86px] shrink-0"
          fittingType="fit"
        />
        <span className="hidden rounded-full border border-sol-crimson/35 bg-sol-crimson/15 px-1.5 py-[1px] font-mono text-[8px] font-semibold text-sol-rose sm:inline-block">
          v5.9.0
        </span>
      </div>
      <a
        href={LINKS.discord}
        target="_blank"
        rel="noreferrer"
        title="Join the Solstice Discord"
        className="hidden shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[8.5px] text-sol-mist transition-colors hover:border-sol-gold/40 hover:text-sol-ink md:inline-flex"
      >
        By. Exodus · {LINKS.handle}
      </a>

      <button
        type="button"
        onClick={onCycleZone}
        title="Cycle reset server"
        className="mx-auto flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-black/30 px-2 py-1 transition-colors hover:border-sol-gold/40"
      >
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sol-live" />
        <span className="hidden font-mono text-[8px] uppercase tracking-[0.16em] text-sol-mist sm:inline">
          Daily Reset
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-sol-gold">
          {ZONE_LABEL[zone]}
        </span>
        <span className="font-mono text-[10.5px] tabular-nums text-sol-ink">
          {clocks?.[zone] ?? "--:--:--"}
        </span>
      </button>

      <div className="ml-auto flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={onSearch}
          title="Quick search (Ctrl+K)"
          className="hidden items-center gap-1 rounded-md border border-white/10 bg-white/[0.02] px-1.5 py-1 font-mono text-[8.5px] text-sol-mist transition-colors hover:border-sol-gold/40 hover:text-sol-ink sm:inline-flex"
        >
          <Command className="h-2.5 w-2.5" />
          K
        </button>
        <button
          type="button"
          onClick={onSchedule}
          title="Daily schedule"
          aria-label="Daily schedule"
          className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-white/[0.02] text-sol-mist transition-colors hover:border-sol-gold/40 hover:text-sol-ink"
        >
          <CalendarClock className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={onQueue}
          aria-pressed={queueActive}
          title="Farming queue"
          className={`relative flex items-center gap-1 rounded-md border px-1.5 py-1 font-mono text-[9px] transition-all ${
            queueActive
              ? "border-sol-gold/70 bg-[linear-gradient(135deg,rgba(239,68,84,0.28),rgba(245,158,11,0.22))] text-sol-ink shadow-[0_0_14px_rgba(239,68,84,0.35)]"
              : "border-sol-gold/25 bg-sol-gold/[0.08] text-sol-gold hover:border-sol-gold/50"
          }`}
        >
          <ListChecks className="h-3 w-3" />
          Queue
          <span className="rounded-full bg-sol-crimson px-1 text-[8.5px] font-semibold leading-[1.4] text-white">
            {queueCount}
          </span>
        </button>
        <span aria-hidden="true" className="hidden items-center gap-1 pl-1 md:flex">
          <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <i className="h-1.5 w-1.5 rounded-full bg-white/20" />
        </span>
      </div>
    </div>
  );
}