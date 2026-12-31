import { Image } from "@/components/ui/image";
import { ASSETS } from "@/lib/solstice-data";
import FeatureCard from "../FeatureCard";

const SCENE_IDS = ["3", "5", "6", "9", "101", "102", "103"];

export default function RerollCard() {
  return (
    <FeatureCard
      eyebrow="Reroll & 37k pack"
      title="Reroll and full-clear, already routed"
      copy="35 dedicated reroll, all-in-one and 37k Primogem routes — with Beta Primogem estimates and a reminder that custom region queuing gives total control."
      badge="35 routes"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
          <Image src={ASSETS.primogem} alt="Primogem" className="h-12 w-12" fittingType="fit" />
        </div>
        <div>
          <p className="font-display text-[30px] font-bold leading-none tracking-[-0.03em] tabular-nums text-sol-ink">35</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-sol-mist">routes included</p>
        </div>
      </div>

      <ul className="mt-4 space-y-1.5 font-mono text-[10.5px] text-sol-mist">
        <li>22 Reroll &amp; All-in-One Maps</li>
        <li>13 Community 37k Primogems</li>
        <li>Est. Primogems (Beta)</li>
      </ul>

      <div className="mt-3 flex flex-wrap gap-1">
        {SCENE_IDS.map((scene) => (
          <span
            key={scene}
            className="rounded border border-sol-gold/25 bg-sol-gold/[0.08] px-1.5 py-0.5 font-mono text-[8.5px] text-sol-gold"
          >
            {scene}
          </span>
        ))}
      </div>
    </FeatureCard>
  );
}