import { Image } from "@/components/ui/image";
import { ASSETS } from "@/lib/solstice-data";
import FeatureCard from "../FeatureCard";
import ResetClocks from "../ResetClocks";

const TIMERS = [
  { label: "Local specialties", value: "48h" },
  { label: "Common enemies", value: "12h" },
  { label: "Elite enemies", value: "4:00 AM" },
];

export default function TimersCard() {
  return (
    <FeatureCard
      eyebrow="Calculator · live timers"
      title="Lv.40–90 in one screen"
      copy="Live owned counts, deficits and per-material checkboxes for every ascension step — beside the reset clock that actually matters."
      badge="wiki-accurate"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
          <Image
            src={ASSETS.rainbowdrop}
            alt="Rainbowdrop Crystal"
            className="h-10 w-10"
            fittingType="fit"
          />
        </div>
        <div className="min-w-0 flex-1">
          <ResetClocks />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {TIMERS.map((timer) => (
          <div key={timer.label} className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-2 py-1.5">
            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-sol-mist">{timer.label}</p>
            <p className="mt-0.5 font-mono text-[11px] text-sol-gold">{timer.value}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 font-mono text-[9.5px] leading-relaxed text-sol-mist">
        Domain schedule · talent &amp; weapon days tracked automatically
      </p>
    </FeatureCard>
  );
}