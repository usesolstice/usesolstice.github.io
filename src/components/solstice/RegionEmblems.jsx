import { Image } from "@/components/ui/image";
import { useI18n } from "@/lib/i18n";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { EMBLEM_REGIONS } from "@/lib/solstice-route-data";

const TEXT_ONLY = [
  "Dragonspine",
  "Windrest Peak",
  "Chenyu Vale",
  "The Upper Chasm",
  "The Chasm — Underground Mines",
  "Enkanomiya",
  "Great Red Sand",
  "Girdle of the Sands",
  "Sea of Bygone Eras",
  "Dunann Deep",
  "Wingspan Peak",
];

export default function RegionEmblems() {
  const { t } = useI18n();
  return (
    <section id="regions" className="relative px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t.features.emblemsEyebrow}
          title={t.features.emblemsTitle}
          description={t.features.emblemsDesc}
        />

        <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {EMBLEM_REGIONS.map((region, index) => (
            <Reveal key={region.name} delay={Math.min(index, 6) * 50}>
              <GlassCard spotlight={false} className="flex h-full items-center gap-3 rounded-xl px-3 py-3">
                <Image
                  src={region.emblem}
                  alt={`${region.name} emblem`}
                  className="h-9 w-9 shrink-0"
                  fittingType="fit"
                />
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-medium text-sol-ink">{region.name}</p>
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-sol-mist/70">
                    {region.sub ? t.features.subRegion : t.features.mainRegion}
                  </p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {TEXT_ONLY.map((name) => (
            <span
              key={name}
              className="rounded-full border border-white/[0.08] bg-white/[0.015] px-2.5 py-1 font-mono text-[9.5px] text-sol-mist"
            >
              {name}
            </span>
          ))}
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-sol-gold/70">
            {t.features.emblemsTotal}
          </span>
        </div>
      </div>
    </section>
  );
}