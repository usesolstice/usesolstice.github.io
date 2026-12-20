import { useI18n } from "@/lib/i18n";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { REGION_CHIPS } from "@/lib/solstice-data";

function Marquee({ items, reverse, duration }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-wrap marquee-mask overflow-hidden">
      <div
        className="marquee-track"
        data-reverse={reverse ? "true" : "false"}
        style={{ animationDuration: duration }}
      >
        {doubled.map((item, index) => (
          <span
            key={`${item.name}-${index}`}
            className={`mx-1.5 shrink-0 whitespace-nowrap rounded-full border px-4 py-2 font-mono text-[11px] ${
              item.sub
                ? "border-white/[0.08] bg-white/[0.015] text-sol-mist"
                : "border-sol-gold/25 bg-white/[0.03] text-sol-ink/90"
            }`}
          >
            {item.sub && <span aria-hidden="true" className="mr-2 text-sol-gold/60">·</span>}
            {item.name}
          </span>
        ))}
      </div>
    </div>
  );
}

const COVERAGE_STATS = [
  { value: "21", label: "Regions & sub-regions" },
  { value: "73", label: "Local specialty mappings" },
  { value: "304", label: "World farming routes" },
  { value: "22", label: "Reroll & clear routes" },
];

export default function RegionCoverage() {
  const { t } = useI18n();
  const rows = [REGION_CHIPS.slice(0, 7), REGION_CHIPS.slice(7, 14), REGION_CHIPS.slice(14)];

  return (
    <section id="coverage" className="relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.features.covEyebrow}
          title={t.features.covTitle}
          description={t.features.covDesc}
        />
      </div>

      <Reveal delay={100} className="mt-12 space-y-3">
        {rows.map((row, index) => (
          <Marquee
            key={`row-${index}`}
            items={row}
            reverse={index % 2 === 1}
            duration={`${52 + index * 14}s`}
          />
        ))}
      </Reveal>

      <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {COVERAGE_STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 70}>
              <GlassCard spotlight={false} className="rounded-xl px-4 py-4 text-center">
                <p className="font-display text-[24px] font-bold leading-none tracking-[-0.03em] tabular-nums text-sol-ink">{stat.value}</p>
                <p className="mt-2 font-mono text-[8.5px] uppercase leading-tight tracking-[0.16em] text-sol-mist">
                  {t.features.covStats[index] || stat.label}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-sol-mist/70">
          {t.features.covFoot}
        </p>
      </div>
    </section>
  );
}