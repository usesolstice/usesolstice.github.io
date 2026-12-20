import { Image } from "@/components/ui/image";
import { ASSETS } from "@/lib/solstice-data";
import FeatureCard from "../FeatureCard";

const RESULTS = [
  { src: ASSETS.frostfairyFlower, name: "Frostfairy Flower", type: "Specialty" },
  { src: ASSETS.fairyWormwood, name: "Fairy Wormwood", type: "Specialty" },
  { src: ASSETS.mechLegend, name: "Local Legend", type: "Enemy" },
];

export default function QuickSearchCard() {
  return (
    <FeatureCard
      eyebrow="Ctrl+K quick search"
      title="Find it by icon, not by memory"
      copy="Instant visual search across characters, weapons, specialties and enemies — then drag a .json straight in and it becomes a route."
      badge="local override"
    >
      <div className="rounded-xl border border-white/10 bg-black/35 p-2.5">
        <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5">
          <span className="font-mono text-[10.5px] text-sol-mist">frost</span>
          <span className="h-3 w-px animate-pulse bg-sol-gold/70" />
          <span className="ml-auto rounded border border-white/10 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-sol-mist">
            ⌘K
          </span>
        </div>

        <ul className="mt-2 space-y-1">
          {RESULTS.map((result) => (
            <li
              key={result.name}
              className="flex items-center gap-2 rounded-lg px-1.5 py-1 transition-colors hover:bg-white/[0.04]"
            >
              <Image
                src={result.src}
                alt=""
                aria-hidden="true"
                className="h-6 w-6 shrink-0"
                fittingType="fit"
              />
              <span className="truncate text-[11.5px] text-sol-ink/85">{result.name}</span>
              <span className="ml-auto rounded border border-white/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-sol-mist">
                {result.type}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {["drag & drop .json", "local override folder", "auto-updater"].map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9.5px] text-sol-mist"
          >
            {chip}
          </span>
        ))}
      </div>
    </FeatureCard>
  );
}