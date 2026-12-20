import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import DualExportCard from "./cards/DualExportCard";
import SmartStackCard from "./cards/SmartStackCard";
import RerollCard from "./cards/RerollCard";
import LatestRegionsCard from "./cards/LatestRegionsCard";
import TimersCard from "./cards/TimersCard";
import QuickSearchCard from "./cards/QuickSearchCard";

export default function BentoFeatures() {
  return (
    <section id="features" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The daily driver"
          title="Every tool you actually open, in one window."
          description="Export, queue, smooth, calculate, time and search — Solstice replaces the folder of scripts and the spreadsheet you keep next to it."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          <Reveal className="lg:col-span-3">
            <DualExportCard />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-3">
            <SmartStackCard />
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