import { Image } from "@/components/ui/image";
import { ASSETS } from "@/lib/solstice-data";
import FeatureCard from "../FeatureCard";
import ResetClocks from "../ResetClocks";

const TIMERS = [
  { label: "Specialties", value: "48h" },
  { label: "Common", value: "12h" },
  { label: "Elites / Ore", value: "4:00 AM" },
  { label: "Iron / Artif.", value: "24h" },
  { label: "Crystal / Fish", value: "72h" },
  { label: "World Bosses", value: "Excluded" },
];

export default function TimersCard() {
  return (
    <FeatureCard
      eyebrow="Wiki-accurate respawn timers"
      title="100% synced cooldowns across every tab"
      copy="Bidirectional cooldown sync between Enemies, Bosses, Regions, Queue, and the Inspector drawer — following exact Genshin Wiki reset rules."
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
            <p className="mt-0.5 font-mono text-[10.5px] text-sol-gold">{timer.value}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 font-mono text-[9.5px] leading-relaxed text-sol-mist">
        Domain schedule · Skip On-Cooldown · 1-click Mark All Done
      </p>
    </FeatureCard>
  );
}