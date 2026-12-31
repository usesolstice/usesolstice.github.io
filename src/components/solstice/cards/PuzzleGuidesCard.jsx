import { BookOpen, PlayCircle, Route } from "lucide-react";
import { Image } from "@/components/ui/image";
import { PUZZLE_GUIDES } from "@/lib/solstice-puzzles-data";
import FeatureCard from "../FeatureCard";

const PREVIEW_GUIDES = PUZZLE_GUIDES.slice(0, 4);

export default function PuzzleGuidesCard() {
  return (
    <FeatureCard
      eyebrow="Puzzle Guides Hub · Beta"
      title="41 Wiki-verified puzzles with 80 TP route links"
      copy="Step-by-step solve cards across all 8 nations — complete with bundled preview images, click-to-zoom lightbox, Beta YouTube guide links, and direct route inspection with zero alt-tabbing."
      badge="41 guides"
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {PREVIEW_GUIDES.map((guide) => (
          <div
            key={guide.id}
            className="overflow-hidden rounded-xl border border-white/[0.08] bg-black/30 transition-colors duration-300 group-hover:border-sol-gold/30"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/50">
              {guide.image ? (
                <Image
                  src={guide.image}
                  alt={guide.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fittingType="fill"
                />
              ) : null}
              <span className="absolute left-1.5 top-1.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.1em] text-sol-gold">
                {guide.region}
              </span>
            </div>
            <p className="truncate px-2 py-1.5 text-[10px] font-medium text-sol-ink/90">
              {guide.title}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[9.5px] text-sol-mist">
        <span className="inline-flex items-center gap-1 rounded-full border border-sol-gold/25 bg-sol-gold/[0.08] px-2.5 py-1 text-sol-gold">
          <BookOpen className="h-3 w-3" /> 8 nations · localized
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-sol-live/25 bg-sol-live/[0.08] px-2.5 py-1 text-sol-live">
          <Route className="h-3 w-3" /> 80 verified TP links
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-sol-crimson/25 bg-sol-crimson/[0.08] px-2.5 py-1 text-sol-rose">
          <PlayCircle className="h-3 w-3" /> YouTube guides (Beta)
        </span>
      </div>
    </FeatureCard>
  );
}
