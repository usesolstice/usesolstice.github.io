import { Crosshair, RefreshCw } from "lucide-react";
import { Image } from "@/components/ui/image";
import FeatureCard from "../FeatureCard";

const BOSS_PREVIEWS = [
  { name: "Aeonblight Drake", src: "/assets/monsters/aeonblight_drake.png" },
  { name: "Maguu Kenki", src: "/assets/monsters/maguu_kenki.png" },
  { name: "Hydro Tulpa", src: "/assets/monsters/hydro_tulpa.png" },
  { name: "Solitary Suanni", src: "/assets/monsters/solitary_suanni.png" },
];

export default function WorldBossesCard() {
  return (
    <FeatureCard
      eyebrow="Verified Bosses"
      title="43 1-WP World Boss arenas"
      copy="16 Elites reclassified and 43 World Bosses verified to a single arena teleport, synced bidirectionally with respawn timers."
      badge="1-WP verified"
    >
      <div className="grid grid-cols-2 gap-1.5">
        {BOSS_PREVIEWS.map((boss) => (
          <div
            key={boss.name}
            className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2 py-1.5"
          >
            <Image src={boss.src} alt={boss.name} className="h-7 w-7 shrink-0 rounded-md object-contain" fittingType="fit" />
            <span className="truncate font-mono text-[8.5px] text-sol-ink/85">{boss.name.split(" ")[0]}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-sol-crimson/25 bg-sol-crimson/[0.08] px-2.5 py-1.5 font-mono text-[9px] text-sol-rose">
        <span className="inline-flex items-center gap-1">
          <Crosshair className="h-3 w-3" /> Bloodmoon UI
        </span>
        <span className="inline-flex items-center gap-1 text-sol-gold">
          <RefreshCw className="h-2.5 w-2.5" /> Live sync
        </span>
      </div>
    </FeatureCard>
  );
}
