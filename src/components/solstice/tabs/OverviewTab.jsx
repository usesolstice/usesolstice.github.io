import { useState } from "react";
import { ArrowUpRight, Globe2, MonitorPlay, Route as RouteIcon, Sparkles } from "lucide-react";
import GlassCard from "../GlassCard";
import Reveal from "../Reveal";
import StatsStrip from "../StatsStrip";
import { SampleDownloadModal } from "../SamplePackControls";
import { LINKS } from "@/lib/solstice-data";

const GATEWAYS = [
  {
    id: "live-app",
    icon: MonitorPlay,
    tag: "Tab 02",
    title: "Launch Interactive Desktop Preview",
    copy: "The real Solstice window — queue cards, the ascension inspector, live reset clocks and the exporter switch, all clickable.",
  },
  {
    id: "route-engine",
    icon: RouteIcon,
    tag: "Tab 03",
    title: "Inspect Smooth Path Engine",
    copy: "Raw pack order against the smoothed run on the real Snezhnaya map: 36 crossings down to 0, 69% less travel.",
  },
  {
    id: "features",
    icon: Globe2,
    tag: "Tab 04",
    title: "Explore 21 Regions & 11 Languages",
    copy: "Every region emblem, all 21 maps, and official HoYoverse naming across 11 language packs.",
  },
];

const WHATS_NEW = [
  {
    title: "Snezhnaya local specialties",
    copy: "Frostfairy Flower, Flockingweed and the Novokitezhgrad chest loop — hand-plotted, not scraped.",
  },
  {
    title: "100% authentic HoYoverse naming",
    copy: "Characters, weapons and materials match the official client in all 11 languages.",
  },
  {
    title: "v7.3 characters & weapons",
    copy: "Anastasya, Danica, Silverdawn and Torrents of Spring are already in the arsenal.",
  },
];

export default function OverviewTab({ onSelect, onOpenCheckout }) {
  const [sampleModalOpen, setSampleModalOpen] = useState(false);

  return (
    <>
      <section className="relative px-4 pb-2 pt-6 sm:px-6 sm:pt-8">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-sol-gold/25 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-sol-gold/90 backdrop-blur">
              <span className="text-sol-crimson">✦</span>
              <span className="text-sol-ink/85">v5.8.8</span>
              <span className="text-white/20">·</span>
              <span>Native AntiAddict &amp; Unicore</span>
              <span className="text-white/20">·</span>
              <span>Up to v7.3</span>
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 text-balance text-[clamp(2.1rem,5.6vw,4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-sol-ink">
              Stop Digging Through <span className="ink-gold">Messy TP Folders.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-[14.5px] leading-relaxed text-sol-mist sm:text-[16px]">
              Solstice is the desktop route manager for people who farm seriously. Pick your targets, stack
              the queue, run once — every <span className="font-mono text-[0.92em] text-sol-ink/90">TP_&lt;n&gt;.json</span>{" "}
              lands with the right <span className="font-mono text-[0.92em] text-sol-ink/90">sceneId</span> stamped.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-7 flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:gap-3">
              <button
                type="button"
                onClick={onOpenCheckout || (() => onSelect("pricing"))}
                className="sheen cta-grad group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_18px_50px_-18px_rgba(239,68,84,0.95)] sm:w-auto"
              >
                Get Solstice — €1 Lifetime
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSampleModalOpen(true)}
                className="w-full rounded-full border border-white/12 bg-white/[0.03] px-5 py-3 text-center text-[13.5px] font-medium text-sol-ink/90 backdrop-blur transition-colors hover:border-sol-gold/45 hover:bg-white/[0.06] sm:w-auto"
              >
                Try Free Sample Packs
              </button>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <p className="mt-5 text-[12px] text-sol-mist">
              Already in paying players&apos; folders worldwide ·{" "}
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noreferrer"
                className="text-sol-gold/90 underline decoration-sol-gold/30 underline-offset-4 transition-colors hover:text-sol-gold"
              >
                join the Discord
              </a>{" "}
              for build notes and support
            </p>
          </Reveal>
        </div>
      </section>

      <StatsStrip />

      <section className="px-4 pb-2 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-3 md:grid-cols-3">
          {GATEWAYS.map((gateway, index) => {
            const Icon = gateway.icon;
            return (
              <Reveal key={gateway.id} delay={index * 80}>
                <div className="group relative h-full">
                  <GlassCard className="flex h-full flex-col rounded-2xl p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sol-gold/25 bg-sol-gold/[0.08] text-sol-gold">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-sol-mist/70">
                        {gateway.tag}
                      </span>
                      <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-sol-mist transition-colors group-hover:text-sol-gold" />
                    </div>
                    <h3 className="mt-3 text-[14px] font-semibold leading-snug tracking-tight text-sol-ink">
                      {gateway.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-sol-mist">{gateway.copy}</p>
                  </GlassCard>
                  <button
                    type="button"
                    onClick={() => onSelect(gateway.id)}
                    aria-label={gateway.title}
                    className="absolute inset-0 z-10 rounded-2xl"
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="px-4 pb-2 pt-5 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="rounded-2xl border border-sol-gold/20 bg-[linear-gradient(120deg,rgba(228,190,120,0.08),rgba(239,68,84,0.05))] p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-sol-gold" />
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-sol-gold/85">
                  What&apos;s new in v5.8.8
                </p>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {WHATS_NEW.map((entry) => (
                  <div key={entry.title}>
                    <p className="text-[12.5px] font-medium text-sol-ink">{entry.title}</p>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-sol-mist">{entry.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SampleDownloadModal
        open={sampleModalOpen}
        onClose={() => setSampleModalOpen(false)}
        onGoToPricing={() => {
          setSampleModalOpen(false);
          onSelect("pricing");
        }}
      />
    </>
  );
}