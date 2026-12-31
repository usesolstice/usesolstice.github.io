import { useState } from "react";
import { Check, Copy, Layers } from "lucide-react";
import FeatureCard from "../FeatureCard";

const PRESET = "SOLSTICE-PRESET:7K2F";
const TARGETS = ["Anastasya", "Danica", "Silverdawn", "Torrents of Spring", "Blazing Lionfang"];

export default function SmartStackCard() {
  const [copied, setCopied] = useState(false);

  const copyPreset = async () => {
    try {
      await navigator.clipboard.writeText(PRESET);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <FeatureCard
      eyebrow="Smart Stack · Mark All Done"
      title="Queue five targets, mark them done in one click"
      copy="Stack characters, weapons, bosses and regions together. Shared mats deduplicate automatically, and 1-click Mark All Done applies Wiki-accurate cooldowns across your queue & loadouts."
      badge="1-click done"
    >
      <div className="flex flex-wrap gap-1.5">
        {TARGETS.map((target) => (
          <span
            key={target}
            className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-sol-ink/85"
          >
            {target}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-sol-gold/25 bg-sol-gold/[0.06] px-2.5 py-2 font-mono text-[10px] text-sol-gold">
        <Layers className="h-3.5 w-3.5" />
        3 shared materials deduped → 1 run
      </div>

      <button
        type="button"
        onClick={copyPreset}
        className="mt-2.5 flex w-full items-center gap-2 rounded-lg border border-white/10 bg-black/35 px-2.5 py-2 font-mono text-[10px] text-sol-ink/85 transition-colors hover:border-sol-gold/40"
      >
        <span className="truncate">{PRESET}</span>
        <span className="ml-auto flex shrink-0 items-center gap-1 text-sol-mist">
          {copied ? <Check className="h-3 w-3 text-sol-live" /> : <Copy className="h-3 w-3" />}
          {copied ? "copied" : "copy"}
        </span>
      </button>
    </FeatureCard>
  );
}