import { useEffect, useRef, useState } from "react";
import { Download, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useI18n } from "@/lib/i18n";
import { BRAND } from "@/lib/solstice-assets";

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/?$/, "/");

export const SAMPLE_PACK = {
  name: "Flockingweed",
  regionLabel: "Snezhnaya Local Specialty",
  pointsCount: 52,
  icon: BRAND.items.flockingweed,
  antiaddictUrl: `${BASE}samples/antiaddict/Flockingweed.zip`,
  antiaddictDownload: "Flockingweed-AntiAddict.zip",
  unicoreUrl: `${BASE}samples/unicore/waypoints.json`,
  unicoreDownload: "waypoints.json",
  slashUrl: `${BASE}samples/slash/solstice.json`,
  slashDownload: "solstice.json",
  shikaUrl: `${BASE}samples/shika/Flockingweed.zip`,
  shikaDownload: "Flockingweed-Shika.zip",
};

export function SampleToast({ message }) {
  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 transition-all duration-300 ${
        message ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      {message && (
        <p className="flex items-center gap-2 whitespace-nowrap rounded-full border border-sol-gold/35 bg-[#120d1a]/95 px-4 py-2 font-mono text-[10.5px] text-sol-ink shadow-[0_18px_40px_-14px_rgba(0,0,0,0.95)] backdrop-blur-xl">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sol-live" />
          {message}
        </p>
      )}
    </div>
  );
}

export function SamplePackControls({ onNotify }) {
  const { t } = useI18n();
  return (
    <div className="mt-5">
      <div className="flex items-center gap-3 rounded-2xl border border-sol-gold/25 bg-[rgba(14,11,22,0.72)] p-2.5">
        <div className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-xl border border-sol-gold/30 bg-[radial-gradient(circle_at_50%_35%,rgba(245,158,11,0.18),rgba(14,11,20,0.92))] p-1">
          <Image src={SAMPLE_PACK.icon} alt={SAMPLE_PACK.name} className="h-full w-full object-contain" fittingType="fit" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[12.5px] leading-snug">
            <span className="font-semibold text-sol-ink">{SAMPLE_PACK.name}</span>
            <span className="text-sol-mist/50">·</span>
            <span className="text-sol-gold/90">{t.sample.regionLabel}</span>
          </p>
          <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-sol-mist">
            {SAMPLE_PACK.pointsCount} {t.sample.meta}
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2">
        <a
          href={SAMPLE_PACK.antiaddictUrl}
          download={SAMPLE_PACK.antiaddictDownload}
          onClick={() => onNotify?.(t.sample.toastAA)}
          className="group flex items-center gap-2.5 rounded-xl border border-sol-crimson/40 bg-[linear-gradient(135deg,rgba(239,68,84,0.16),rgba(245,158,11,0.10))] px-3.5 py-2.5 text-left transition-all duration-200 hover:-translate-y-[1px] hover:border-sol-gold/60 hover:bg-[linear-gradient(135deg,rgba(239,68,84,0.24),rgba(245,158,11,0.16))] hover:shadow-[0_10px_28px_-14px_rgba(239,68,84,0.9)]"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-sol-crimson/45 bg-sol-crimson/15 text-sol-gold transition-colors group-hover:bg-sol-crimson/25 group-hover:text-white">
            <Download className="h-3.5 w-3.5" />
          </span>
          <span className="min-w-0 flex-1 text-[12px] font-semibold text-sol-ink">{t.sample.dlAA}</span>
          <span className="shrink-0 font-mono text-[9px] text-sol-mist">{t.sample.dlAASub}</span>
        </a>

        <a
          href={SAMPLE_PACK.unicoreUrl}
          download={SAMPLE_PACK.unicoreDownload}
          onClick={() => onNotify?.(t.sample.toastUni)}
          className="group flex items-center gap-2.5 rounded-xl border border-sol-gold/30 bg-white/[0.04] px-3.5 py-2.5 text-left transition-all duration-200 hover:-translate-y-[1px] hover:border-sol-gold/60 hover:bg-sol-gold/[0.10] hover:shadow-[0_10px_28px_-14px_rgba(228,190,120,0.6)]"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-sol-gold/35 bg-sol-gold/10 text-sol-gold transition-colors group-hover:bg-sol-gold/20 group-hover:text-sol-ink">
            <Download className="h-3.5 w-3.5" />
          </span>
          <span className="min-w-0 flex-1 text-[12px] font-semibold text-sol-ink">{t.sample.dlUni}</span>
          <span className="shrink-0 font-mono text-[9px] text-sol-mist">{t.sample.dlUniSub}</span>
        </a>

        <a
          href={SAMPLE_PACK.slashUrl}
          download={SAMPLE_PACK.slashDownload}
          onClick={() => onNotify?.(t.sample.toastSlash)}
          className="group flex items-center gap-2.5 rounded-xl border border-[#dc2626]/45 bg-[#dc2626]/[0.12] px-3.5 py-2.5 text-left transition-all duration-200 hover:-translate-y-[1px] hover:border-[#f87171]/75 hover:bg-[#dc2626]/[0.20] hover:shadow-[0_10px_28px_-14px_rgba(220,38,38,0.85)]"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[#f87171]/45 bg-[#dc2626]/20 text-sol-rose transition-colors group-hover:bg-[#dc2626]/35 group-hover:text-white">
            <Download className="h-3.5 w-3.5" />
          </span>
          <span className="min-w-0 flex-1 text-[12px] font-semibold text-sol-ink">{t.sample.dlSlash}</span>
          <span className="shrink-0 font-mono text-[9px] text-sol-mist">{t.sample.dlSlashSub}</span>
        </a>

        <a
          href={SAMPLE_PACK.shikaUrl}
          download={SAMPLE_PACK.shikaDownload}
          onClick={() => onNotify?.(t.sample.toastShika)}
          className="group flex items-center gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/[0.10] px-3.5 py-2.5 text-left transition-all duration-200 hover:-translate-y-[1px] hover:border-amber-400/75 hover:bg-amber-500/[0.18] hover:shadow-[0_10px_28px_-14px_rgba(245,158,11,0.7)]"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-amber-400/45 bg-amber-500/20 text-amber-300 transition-colors group-hover:bg-amber-500/35 group-hover:text-white">
            <Download className="h-3.5 w-3.5" />
          </span>
          <span className="min-w-0 flex-1 text-[12px] font-semibold text-sol-ink">{t.sample.dlShika}</span>
          <span className="shrink-0 font-mono text-[9px] text-sol-mist">{t.sample.dlShikaSub}</span>
        </a>
      </div>

      <div className="mt-3 space-y-1 rounded-xl border border-white/[0.06] bg-black/25 px-3 py-2 text-[11px] leading-snug text-sol-mist">
        <p>
          <span className="font-semibold text-sol-ink/85">{t.sample.hintAA1}</span>{" "}
          {t.sample.hintAA2}
          <code className="font-mono text-[10px] text-sol-gold/90">Flockingweed.zip</code>
          {t.sample.hintAA3}
        </p>
        <p>
          <span className="font-semibold text-sol-ink/85">{t.sample.hintUni1}</span>{" "}
          {t.sample.hintUni2}
          <code className="font-mono text-[10px] text-sol-gold/90">waypoints.json</code>
          {t.sample.hintUni3}
        </p>
        <p>
          <span className="font-semibold text-sol-ink/85">{t.sample.hintSlash1}</span>{" "}
          {t.sample.hintSlash2}
          <code className="font-mono text-[10px] text-sol-rose/95">solstice.json</code>
          {t.sample.hintSlash3}
        </p>
        <p>
          <span className="font-semibold text-sol-ink/85">{t.sample.hintShika1}</span>{" "}
          {t.sample.hintShika2}
          <code className="font-mono text-[10px] text-amber-300/95">TP_*.json</code>
          {t.sample.hintShika3}
        </p>
      </div>
    </div>
  );
}

export function SampleDownloadModal({ open, onClose, onGoToPricing }) {
  const { t } = useI18n();
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(null), 3000);
  };

  if (!open) return null;

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sample-modal-title"
        className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      >
        <div
          aria-hidden="true"
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
        />

        <div
          className="relative w-full max-w-lg rounded-3xl p-px shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          style={{
            backgroundImage:
              "linear-gradient(140deg, rgba(239,68,84,0.65), rgba(228,190,120,0.45) 48%, rgba(255,255,255,0.12))",
          }}
        >
          <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#100c18]/96 p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-55 blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(239,68,84,0.32), transparent 70%)" }}
            />

            <div className="relative flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-sol-gold/85">
                  {t.sample.modalEyebrow}
                </p>
                <h3
                  id="sample-modal-title"
                  className="mt-1 font-display text-[22px] font-bold leading-tight tracking-[-0.03em] text-sol-ink"
                >
                  {t.sample.modalTitle}
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-sol-mist">
                  {t.sample.modalDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sample download modal"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-sol-mist transition-colors hover:border-sol-crimson/60 hover:text-sol-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative">
              <SamplePackControls onNotify={notify} />
            </div>

            <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-sol-mist/75">
                {t.sample.modalFoot}
              </span>
              <button
                type="button"
                onClick={onGoToPricing}
                className="shrink-0 text-[12px] font-semibold text-sol-gold transition-colors hover:text-sol-ink"
              >
                {t.sample.viewPricing}
              </button>
            </div>
          </div>
        </div>
      </div>

      <SampleToast message={toast} />
    </>
  );
}
