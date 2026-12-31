import { FileJson2, FolderOpen, Undo2 } from "lucide-react";
import { Image } from "@/components/ui/image";
import { BRAND } from "@/lib/solstice-assets";
import FeatureCard from "../FeatureCard";

const FILES = [
  ["TP_3.json", "3"],
  ["TP_5.json", "5"],
  ["TP_6.json", "6"],
  ["TP_101.json", "101"],
];

export default function DualExportCard() {
  return (
    <FeatureCard
      eyebrow="Native quad export"
      title="AntiAddict, Unicore, Slash & Shika, all native"
      copy="Output AntiAddict TP_<n>.json folders with stamped sceneIds, swap Unicore waypoints.json, auto-scan Slash S-GI-Next\\teleports (solstice.json), or wipe & paste flat Shika TP_<n>.json directly into .shikahub\\shika\\teleports."
      badge="v5.9.0"
    >
      <div className="rounded-xl border border-white/[0.07] bg-black/35 p-3">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-sol-mist">
          <Image src={BRAND.providers.antiaddict} alt="AntiAddict" className="h-4 w-4 rounded-sm" fittingType="fit" />
          <FolderOpen className="h-3.5 w-3.5 text-sol-gold/70" />
          <span>AntiAddict / SmartStack</span>
          <span className="ml-auto text-[9px] text-sol-mist/60">4 files</span>
        </div>
        <ul className="mt-2.5 space-y-1.5">
          {FILES.map(([name, scene]) => (
            <li
              key={name}
              className="flex items-center gap-2 rounded-lg border border-white/[0.05] bg-white/[0.02] px-2 py-1.5 font-mono text-[10.5px]"
            >
              <FileJson2 className="h-3.5 w-3.5 text-sol-mist/70" />
              <span className="text-sol-ink/85">{name}</span>
              <span className="ml-auto rounded border border-sol-gold/25 bg-sol-gold/[0.08] px-1.5 py-0.5 text-[8.5px] uppercase tracking-[0.1em] text-sol-gold">
                sceneId {scene}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 font-mono text-[10px] text-sol-ink/85">
        <Image src={BRAND.providers.unicore} alt="Unicore" className="h-4 w-4 rounded-sm" fittingType="fit" />
        <span>waypoints.json</span>
        <span className="ml-auto flex items-center gap-1 text-sol-mist">
          <Undo2 className="h-3 w-3" /> 1-click swap · undo
        </span>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2 rounded-lg border border-sol-crimson/35 bg-sol-crimson/[0.09] px-2.5 py-2 font-mono text-[10px] text-sol-ink/90">
        <Image src={BRAND.providers.slash} alt="Slash" className="h-4 w-4 rounded-sm" fittingType="fit" />
        <span>solstice.json</span>
        <span className="rounded border border-sol-crimson/35 bg-black/35 px-1.5 py-0.5 text-[8px] text-sol-rose">
          sgi-teleports
        </span>
        <span className="ml-auto flex items-center gap-1 text-[9.5px] text-sol-mist">
          <Undo2 className="h-3 w-3 text-sol-rose" /> auto-scan · 1-by-1
        </span>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2 rounded-lg border border-amber-500/35 bg-amber-500/[0.09] px-2.5 py-2 font-mono text-[10px] text-sol-ink/90">
        <Image src={BRAND.providers.shika} alt="Shika" className="h-4 w-4 rounded-sm" fittingType="fit" />
        <span>TP_1.json</span>
        <span className="rounded border border-amber-500/35 bg-black/35 px-1.5 py-0.5 text-[8px] text-amber-300">
          .shikahub
        </span>
        <span className="ml-auto flex items-center gap-1 text-[9.5px] text-sol-mist">
          <Undo2 className="h-3 w-3 text-amber-300" /> wipe &amp; swap · undo
        </span>
      </div>
    </FeatureCard>
  );
}