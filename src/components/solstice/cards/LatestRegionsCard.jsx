import { Image } from "@/components/ui/image";
import { ASSETS } from "@/lib/solstice-data";
import FeatureCard from "../FeatureCard";

const EMBLEMS = [
  { src: ASSETS.templeOfSpace, name: "Temple of Space" },
  { src: ASSETS.frostMoon, name: "Frost Moon" },
  { src: ASSETS.ancientSacredMountain, name: "Ancient Sacred Mountain" },
  { src: ASSETS.frostfairyFlower, name: "Frostfairy Flower" },
];

export default function LatestRegionsCard() {
  return (
    <FeatureCard
      eyebrow="Hand-crafted latest regions"
      title="Snezhnaya to Nod-Krai, plotted by hand"
      copy="Frost Moon, Temple of Space, Ancient Sacred Mountain and Dunann Deep are hand-plotted with strict Local Specialty region locking — a route never crosses a border you cannot cross."
      badge="v7.0 → v7.3"
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {EMBLEMS.map((emblem) => (
          <div
            key={emblem.name}
            className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 text-center transition-colors duration-500 group-hover:border-sol-gold/25"
          >
            <Image
              src={emblem.src}
              alt={emblem.name}
              className="mx-auto h-11 w-11"
              fittingType="fit"
            />
            <p className="mt-2 font-mono text-[8px] uppercase leading-tight tracking-[0.1em] text-sol-mist">
              {emblem.name}
            </p>
          </div>
        ))}
      </div>
    </FeatureCard>
  );
}