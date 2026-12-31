import { BRAND } from "@/lib/solstice-assets";

const EXPORTERS = {
  antiaddict: { label: "AntiAddict", detail: "TP_<n>.json · sceneId auto-stamped", icon: BRAND.providers.antiaddict },
  unicore: { label: "Unicore", detail: "waypoints.json · 1-click Undo", icon: BRAND.providers.unicore },
  slash: { label: "Slash", detail: "solstice.json (sgi-teleports) · 1-click Undo", icon: BRAND.providers.slash },
  shika: { label: "Shika", detail: "TP_<n>.json · auto-wipe & Undo", icon: BRAND.providers.shika },
};

export default function AppStatusBar({ exporter, onExporter, smartStack, smoothRoute, onSmartStack, onSmoothRoute, onExport }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.07] bg-[rgba(19,13,21,0.88)] px-2.5 py-2">
      <div className="flex items-center gap-1 rounded-md border border-white/10 bg-black/40 p-0.5">
        {Object.entries(EXPORTERS).map(([key, entry]) => (
          <button
            key={key}
            type="button"
            onClick={() => onExporter(key)}
            aria-pressed={exporter === key}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] transition-colors ${
              exporter === key ? "cta-grad text-white" : "text-sol-mist hover:text-sol-ink"
            }`}
          >
            <img src={entry.icon} alt="" className="h-3 w-3 rounded-[2px] object-contain" />
            {entry.label}
          </button>
        ))}
      </div>
      <p className="hidden font-mono text-[8px] text-sol-mist/80 sm:block">{EXPORTERS[exporter]?.detail}</p>

      <div className="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          onClick={onSmartStack}
          aria-pressed={smartStack}
          className={`rounded-full border px-2 py-0.5 font-mono text-[8px] transition-colors ${
            smartStack
              ? "border-sol-live/40 bg-sol-live/10 text-sol-live"
              : "border-white/10 bg-white/[0.02] text-sol-mist"
          }`}
        >
          Smart Stack
        </button>
        <button
          type="button"
          onClick={onSmoothRoute}
          aria-pressed={smoothRoute}
          className={`rounded-full border px-2 py-0.5 font-mono text-[8px] transition-colors ${
            smoothRoute
              ? "border-sol-gold/40 bg-sol-gold/10 text-sol-gold"
              : "border-white/10 bg-white/[0.02] text-sol-mist"
          }`}
        >
          Smooth Route
        </button>
        <button
          type="button"
          onClick={onExport}
          className="sheen cta-grad rounded-md px-2.5 py-1 text-[10px] font-semibold text-white shadow-[0_8px_24px_-12px_rgba(225,29,72,0.9)]"
        >
          Load / Export Route
        </button>
      </div>
    </div>
  );
}