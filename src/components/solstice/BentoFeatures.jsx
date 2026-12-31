import { useI18n } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import DualExportCard from "./cards/DualExportCard";
import SmartStackCard from "./cards/SmartStackCard";
import RerollCard from "./cards/RerollCard";
import LatestRegionsCard from "./cards/LatestRegionsCard";
import TimersCard from "./cards/TimersCard";
import QuickSearchCard from "./cards/QuickSearchCard";
import PuzzleGuidesCard from "./cards/PuzzleGuidesCard";
import WorldBossesCard from "./cards/WorldBossesCard";

export default function BentoFeatures() {
  const { t } = useI18n();
  return (
    <section id="features" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t.features.bentoEyebrow}
          title={t.features.bentoTitle}
          description={t.features.bentoDesc}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          <Reveal className="lg:col-span-3">
            <DualExportCard />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-3">
            <SmartStackCard />
          </Reveal>
          <Reveal delay={0} className="lg:col-span-4">
            <PuzzleGuidesCard />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-2">
            <WorldBossesCard />
          </Reveal>
          <Reveal delay={0} className="lg:col-span-2">
            <RerollCard />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-4">
            <LatestRegionsCard />
          </Reveal>
          <Reveal delay={0} className="lg:col-span-3">
            <TimersCard />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-3">
            <QuickSearchCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}