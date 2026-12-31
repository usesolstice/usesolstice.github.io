import { useState } from "react";
import { ArrowUpRight, Globe2, MonitorPlay, Route as RouteIcon, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import GlassCard from "../GlassCard";
import Reveal from "../Reveal";
import StatsStrip from "../StatsStrip";
import { SampleDownloadModal } from "../SamplePackControls";
import { CHANGELOG_RELEASES, LINKS } from "@/lib/solstice-data";

const GATEWAY_META = [
  { id: "live-app", icon: MonitorPlay },
  { id: "route-engine", icon: RouteIcon },
  { id: "features", icon: Globe2 },
];

export default function OverviewTab({ onSelect, onOpenCheckout }) {
  const { t } = useI18n();
  const [sampleModalOpen, setSampleModalOpen] = useState(false);
  const [releaseVer, setReleaseVer] = useState("v5.9.0");
  const activeRelease =
    CHANGELOG_RELEASES.find((r) => r.version === releaseVer) || CHANGELOG_RELEASES[0];

  return (
    <>
      <section className="relative px-4 pb-2 pt-6 sm:px-6 sm:pt-8">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full border border-sol-gold/25 bg-white/[0.03] px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-sol-gold/90 backdrop-blur sm:px-3.5 sm:text-[10px] sm:tracking-[0.16em]">
              <span className="text-sol-crimson">✦</span>
              <span className="text-sol-ink/85">v5.9.0</span>
              <span className="text-white/20">·</span>
              <span>{t.hero.badgeMid}</span>
              <span className="text-white/20">·</span>
              <span>{t.hero.badgeEnd}</span>
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 text-balance text-[clamp(2.1rem,5.6vw,4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-sol-ink">
              {t.hero.titleStart}
              <span className="ink-gold">{t.hero.titleAccent}</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-[14.5px] leading-relaxed text-sol-mist sm:text-[16px]">
              {t.hero.sub1}
              <span className="font-mono text-[0.92em] text-sol-ink/90">TP_&lt;n&gt;.json</span>
              {t.hero.sub2}
              <span className="font-mono text-[0.92em] text-sol-ink/90">sceneId</span>
              {t.hero.sub3}
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-7 flex flex-col items-center justify-center gap-2.5 sm:flex-row sm:gap-3">
              <button
                type="button"
                onClick={onOpenCheckout || (() => onSelect("pricing"))}
                className="sheen cta-grad group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_18px_50px_-18px_rgba(239,68,84,0.95)] sm:w-auto"
              >
                {t.hero.ctaBuy}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSampleModalOpen(true)}
                className="w-full rounded-full border border-white/12 bg-white/[0.03] px-5 py-3 text-center text-[13.5px] font-medium text-sol-ink/90 backdrop-blur transition-colors hover:border-sol-gold/45 hover:bg-white/[0.06] sm:w-auto"
              >
                {t.hero.ctaSample}
              </button>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <p className="mt-5 text-[12px] text-sol-mist">
              {t.hero.proofStart}
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noreferrer"
                className="text-sol-gold/90 underline decoration-sol-gold/30 underline-offset-4 transition-colors hover:text-sol-gold"
              >
                {t.hero.proofLink}
              </a>
              {t.hero.proofEnd}
            </p>
          </Reveal>
        </div>
      </section>

      <StatsStrip />

      <section className="px-4 pb-2 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-3 md:grid-cols-3">
          {GATEWAY_META.map((meta, index) => {
            const Icon = meta.icon;
            const gateway = t.gateways[index];
            return (
              <Reveal key={meta.id} delay={index * 80}>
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
                    onClick={() => onSelect(meta.id)}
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
            <div className="rounded-2xl border border-sol-gold/20 bg-[linear-gradient(120deg,rgba(225,29,72,0.09),rgba(228,190,120,0.07))] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-sol-gold" />
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-sol-gold/90">
                    {releaseVer === "v5.9.0" ? t.whatsNew.eyebrow : `Release Notes · ${activeRelease.version}`}
                  </p>
                  <span className="rounded-full border border-sol-crimson/35 bg-sol-crimson/15 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-sol-rose">
                    {activeRelease.badge}
                  </span>
                </div>

                <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/35 p-0.5">
                  {CHANGELOG_RELEASES.map((rel) => (
                    <button
                      key={rel.version}
                      type="button"
                      onClick={() => setReleaseVer(rel.version)}
                      aria-pressed={releaseVer === rel.version}
                      className={`rounded-full px-2.5 py-1 font-mono text-[9px] font-semibold transition-all ${
                        releaseVer === rel.version
                          ? "cta-grad text-white shadow-[0_2px_10px_rgba(225,29,72,0.45)]"
                          : "text-sol-mist hover:text-sol-ink"
                      }`}
                    >
                      {rel.version}
                    </button>
                  ))}
                </div>
              </div>

              {releaseVer === "v5.9.0" ? (
                <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
                  {t.whatsNew.items.map((entry) => (
                    <div
                      key={entry.title}
                      className="rounded-xl border border-white/[0.06] bg-black/20 p-3"
                    >
                      <p className="text-[12.5px] font-semibold text-sol-ink">{entry.title}</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-sol-mist">{entry.copy}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {activeRelease.items.map((entry) => (
                    <div
                      key={entry.title}
                      className="rounded-xl border border-white/[0.06] bg-black/20 p-3"
                    >
                      <p className="text-[12.5px] font-semibold text-sol-ink">{entry.title}</p>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-sol-mist">{entry.copy}</p>
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-3 font-mono text-[9px] tracking-[0.08em] text-sol-mist/75">
                {activeRelease.summary}
              </p>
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
