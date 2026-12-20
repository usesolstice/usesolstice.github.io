import { useI18n } from "@/lib/i18n";
import Counter from "./Counter";
import GlassCard from "./GlassCard";
import { STATS } from "@/lib/solstice-data";

export default function StatsStrip() {
  const { t } = useI18n();
  return (
    <section aria-label="Solstice in numbers" className="relative px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <GlassCard spotlight={false} hoverBorder={false} className="rounded-2xl px-3 py-5 sm:px-6">
          <dl className="grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`px-2 text-center ${index % 2 === 1 ? "border-l border-white/[0.06]" : ""} ${
                  index % 3 !== 0 ? "sm:border-l sm:border-white/[0.06]" : "sm:border-l-0"
                } lg:border-l lg:border-white/[0.06] lg:first:border-l-0`}
              >
                <dd className="font-display text-[26px] font-bold leading-none tracking-[-0.03em] tabular-nums text-sol-ink sm:text-[28px]">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-sol-gold/75">
                  {t.stats[index]?.label || stat.label}
                </dt>
                <p className="mt-1 text-[10.5px] text-sol-mist/70">
                  {t.stats[index]?.note || stat.note}
                </p>
              </div>
            ))}
          </dl>
        </GlassCard>
      </div>
    </section>
  );
}