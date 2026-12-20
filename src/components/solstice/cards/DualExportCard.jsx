import { FileJson2, FolderOpen, Undo2 } from "lucide-react";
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
      eyebrow="Native dual export"
      title="AntiAddict and Unicore, without a second tool"
      copy="Write a full TP_<n>.json set with sceneIds already stamped, or swap to a single Unicore waypoints.json — both native, both reversible."
      badge="v5.8.8"
    >
      <div className="rounded-xl border border-white/[0.07] bg-black/35 p-3">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-sol-mist">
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
        <FileJson2 className="h-3.5 w-3.5 text-sol-gold/70" />
        <span>waypoints.json</span>
        <span className="ml-auto flex items-center gap-1 text-sol-mist">
          <Undo2 className="h-3 w-3" /> 1-click swap · undo
        </span>
      </div>
    </FeatureCard>
  );
}