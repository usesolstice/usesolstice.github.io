import { useState } from "react";
import { Image } from "@/components/ui/image";
import { useI18n } from "@/lib/i18n";
import { ASSETS, LANGUAGES } from "@/lib/solstice-data";
import CountryFlag from "./CountryFlag";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const PILL = {
  EN: "EN",
  ZH: "简体",
  "ZH-TW": "繁體",
  JA: "日本語",
  KO: "한국어",
  RU: "РУС",
  FR: "FR",
  DE: "DE",
  IT: "IT",
  TR: "TR",
  ID: "ID",
  PT: "PT-BR",
  ES: "ES",
  TH: "ไทย",
  VI: "VI",
  FIL: "FIL",
  HI: "HI",
};

export default function LanguageShowcase() {
  const { t } = useI18n();
  const [activeCode, setActiveCode] = useState("EN");
  const active = LANGUAGES.find((language) => language.code === activeCode) || LANGUAGES[0];

  return (
    <section id="languages" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t.features.langEyebrow}
          title={t.features.langTitle}
          description={t.features.langDesc}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <Reveal>
            <GlassCard spotlight={false} className="rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-4">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-sol-gold/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-white/10"
                  />
                  <Image
                    src={ASSETS.world}
                    alt="Teyvat globe emblem"
                    className="h-11 w-11"
                    fittingType="fit"
                  />
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-sol-gold/75">
                    {t.features.langPack}
                  </p>
                  <p className="mt-1 text-[13px] text-sol-mist">
                    {t.features.langTap}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                {LANGUAGES.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    onClick={() => setActiveCode(language.code)}
                    aria-pressed={activeCode === language.code}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-1.5 font-mono text-[11px] transition-colors duration-300 ${
                      activeCode === language.code
                        ? "border-sol-gold/50 bg-sol-gold/10 text-sol-ink"
                        : "border-white/10 bg-white/[0.02] text-sol-mist hover:border-white/25 hover:text-sol-ink"
                    }`}
                  >
                    <CountryFlag code={language.code} className="h-2.5 w-[15px]" />
                    <span>{PILL[language.code] || language.code}</span>
                  </button>
                ))}
              </div>

              <p className="mt-4 font-mono text-[9.5px] leading-relaxed text-sol-mist/70">
                Includes all 15 official Genshin Impact text languages plus Filipino &amp; हिन्दी (17 total).
                Language packs swap UI labels, Puzzle Guides, and in-game names together.
              </p>
            </GlassCard>
          </Reveal>

          <Reveal delay={100}>
            <GlassCard spotlight={false} className="rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-sol-mist">
                <span>Ascension card</span>
                <span className="text-sol-gold/80">{active.code}</span>
              </div>

              <div key={active.code} className="fade-swap mt-5">
                <p className="font-display text-[30px] font-bold leading-none tracking-[-0.03em] text-sol-ink">{active.char}</p>
                <p className="mt-2 font-mono text-[10px] text-sol-mist">Lv. 40 → 90 · {active.ui}</p>

                <dl className="mt-5 space-y-2.5">
                  {[
                    { label: "Region", value: active.region },
                    { label: "Specialty", value: `${active.mat} × 168` },
                    { label: "Export", value: "TP_<n>.json" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-2"
                    >
                      <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-sol-mist">
                        {row.label}
                      </dt>
                      <dd className="text-right font-mono text-[12px] text-sol-ink/90">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-lg border border-sol-gold/25 bg-sol-gold/[0.06] px-3 py-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sol-live" />
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-sol-gold">
                  {active.fallback ? "Official client default naming" : "100% official HoYoverse naming"}
                </p>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}