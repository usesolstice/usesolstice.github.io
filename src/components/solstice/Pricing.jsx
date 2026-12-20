import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import GlassCard from "./GlassCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { SamplePackControls, SampleToast } from "./SamplePackControls";
import { LINKS } from "@/lib/solstice-data";

const LIFETIME_INCLUDES = [
  "611 built-in routes · 133,179+ waypoints",
  "Native AntiAddict TP_<n>.json + Unicore waypoints.json",
  "11 language packs with official in-game naming",
  "Smart Stack queue, daily presets, Lv.40–90 calculator",
  "Every future update, free — auto-updater built in",
];

const FREE_INCLUDES = [
  "Ready-to-drop sample route packs",
  "AntiAddict and Unicore ready",
  "No signup, no card, no limits on trying",
];

const THAI_NOTICE =
  "🇹🇭 คนไทยที่อยากซื้อ Solstice ทัก DM มาได้เลยครับ! ดูแลเอง ตอบไว รองรับการโอนผ่านบัญชีไทย / TrueMoney Wallet ไม่ต้องยุ่งยาก";

export default function Pricing({ onOpenCheckout }) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(null), 3000);
  };

  return (
    <section id="pricing" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Pricing"
          title="One payment. Every future build."
          description="No subscription, no tiers, no per-route packs. €1 buys the whole app for as long as it keeps shipping — which, judging by v5.8.8, is often."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
          <Reveal>
            <div
              className="h-full rounded-3xl p-px shadow-[0_0_70px_-16px_rgba(239,68,84,0.55)]"
              style={{
                backgroundImage:
                  "linear-gradient(140deg, rgba(239,68,84,0.9), rgba(228,190,120,0.55) 45%, rgba(245,158,11,0.35) 70%, rgba(239,68,84,0.65))",
              }}
            >
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#100c18]/96 p-6 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-70 blur-3xl"
                  style={{ background: "radial-gradient(circle, rgba(239,68,84,0.35), transparent 70%)" }}
                />

                <div className="relative flex items-center gap-2">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-sol-gold/85">
                    Solstice lifetime
                  </p>
                  <span className="ml-auto rounded-full border border-sol-gold/30 bg-sol-gold/10 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-sol-gold">
                    One-time
                  </span>
                </div>

                <div className="relative mt-5 flex items-end gap-3">
                  <p className="font-display text-[64px] font-extrabold leading-none tracking-[-0.03em] tabular-nums text-sol-ink">€1</p>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-sol-mist">
                    paid once
                  </p>
                </div>
                <p className="relative mt-2 text-[13.5px] leading-relaxed text-sol-mist">
                  The full desktop app, every route pack it ships, and lifetime updates — the same build
                  already running in paying players&apos; folders.
                </p>

                <ul className="relative mt-5 space-y-2.5">
                  {LIFETIME_INCLUDES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sol-gold/15">
                        <Check className="h-2.5 w-2.5 text-sol-gold" />
                      </span>
                      <span className="text-[13px] leading-relaxed text-sol-ink/85">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={onOpenCheckout}
                    className="sheen cta-grad group inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[13.5px] font-semibold text-white shadow-[0_16px_44px_-18px_rgba(239,68,84,0.95)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    Get Solstice — €1
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                  <a
                    href={LINKS.discord}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-white/12 px-5 py-3.5 text-[13px] font-medium text-sol-ink/85 transition-colors hover:border-sol-gold/45 hover:text-sol-ink"
                  >
                    Ask in Discord
                  </a>
                </div>
                <p className="relative mt-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-sol-mist/70">
                  Delivered from the official site · lifetime updates included
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div id="free-sample-packs" className="h-full scroll-mt-28">
              <GlassCard className="flex h-full flex-col rounded-3xl p-6 sm:p-7">
              <div className="flex items-center gap-2">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-sol-mist">
                  Free sample packs
                </p>
                <span className="ml-auto rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-sol-mist">
                  Try first
                </span>
              </div>

              <div className="mt-5 flex items-end gap-3">
                <p className="font-display text-[52px] font-bold leading-none tracking-[-0.03em] tabular-nums text-sol-ink">€0</p>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-sol-mist">
                  no card
                </p>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-sol-mist">
                Drop a sample pack into your folder, run it, and compare the pathing to whatever you use
                today. If it is not obviously better, keep your €1.
              </p>

              <ul className="mt-5 space-y-2.5">
                {FREE_INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10">
                      <Check className="h-2.5 w-2.5 text-sol-ink/70" />
                    </span>
                    <span className="text-[13px] leading-relaxed text-sol-ink/80">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <SamplePackControls onNotify={notify} />
              </div>
              </GlassCard>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-4 overflow-hidden rounded-2xl border border-sol-gold/20 bg-[linear-gradient(120deg,rgba(228,190,120,0.10),rgba(239,68,84,0.07))] p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex shrink-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-sol-gold/30 bg-black/30 text-[15px]"
                >
                  🇹🇭
                </span>
                <p className="font-mono text-[9px] uppercase leading-tight tracking-[0.22em] text-sol-gold/85">
                  Thai
                  <br />
                  buyers
                </p>
              </div>

              <p lang="th" className="flex-1 text-pretty text-[13.5px] leading-relaxed text-sol-ink/90">
                {THAI_NOTICE}
              </p>

              <a
                href={LINKS.discord}
                target="_blank"
                rel="noreferrer"
                className="sheen cta-grad inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-[12.5px] font-semibold text-white"
              >
                Contact / Join Discord
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
      <SampleToast message={toast} />
    </section>
  );
}