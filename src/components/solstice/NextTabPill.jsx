import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { nextTabFor } from "@/lib/solstice-tabs";

export default function NextTabPill({ tab, onSelect }) {
  const { t } = useI18n();
  const next = nextTabFor(tab);

  return (
    <div className="flex justify-center px-4 pb-8 pt-1">
      <button
        type="button"
        onClick={() => onSelect(next.id)}
        className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2.5 text-[12.5px] text-sol-ink/85 backdrop-blur transition-colors hover:border-sol-gold/45 hover:bg-white/[0.06] hover:text-sol-ink"
      >
        <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-sol-gold/70">
          {t.nav.next}
        </span>
        {t.nav.nextLabels[tab] || next.label}
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </div>
  );
}