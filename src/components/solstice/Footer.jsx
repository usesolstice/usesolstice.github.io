import { useEffect, useState } from "react";
import { Check, Copy, MessageCircle, Pause, Play } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useI18n } from "@/lib/i18n";
import { BRAND } from "@/lib/solstice-assets";
import { LINKS } from "@/lib/solstice-data";
import { TABS } from "@/lib/solstice-tabs";
import { applyMotionPreference, readMotionPreference } from "@/lib/motion";

export default function Footer({ onSelect }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const preference = readMotionPreference();
    setReduced(preference);
    applyMotionPreference(preference);
  }, []);

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.handle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const toggleMotion = () => {
    const next = !reduced;
    setReduced(next);
    applyMotionPreference(next);
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.06] px-4 pb-8 pt-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <button
              type="button"
              onClick={() => onSelect("overview")}
              title="Solstice v5.8.8"
              className="inline-block"
            >
              <Image src={BRAND.logo} alt="Solstice" className="h-6 w-[108px]" fittingType="fit" />
            </button>
            <p className="mt-3 text-[12.5px] leading-relaxed text-sol-mist">
              {t.footer.tagline}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-3.5 py-1.5 text-[12px] text-sol-ink/85 transition-colors hover:border-sol-gold/45 hover:text-sol-ink"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {t.footer.joinDiscord}
              </a>
              <button
                type="button"
                onClick={copyHandle}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-3.5 py-1.5 font-mono text-[11px] text-sol-mist transition-colors hover:border-sol-gold/45 hover:text-sol-ink"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-sol-live" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? t.footer.copied : LINKS.handle}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-sol-gold/70">{t.footer.colTabs}</p>
              <ul className="mt-2.5 space-y-1.5">
                {TABS.map((tab) => (
                  <li key={tab.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(tab.id)}
                      className="text-[12px] text-sol-mist transition-colors hover:text-sol-ink"
                    >
                      {t.nav.tabs[tab.id] || tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-sol-gold/70">{t.footer.colProduct}</p>
              <ul className="mt-2.5 space-y-1.5">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelect("pricing")}
                    className="text-[12px] text-sol-mist transition-colors hover:text-sol-ink"
                  >
                    {t.footer.lifetime}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onSelect("pricing");
                      window.setTimeout(() => {
                        document.getElementById("free-sample-packs")?.scrollIntoView({
                          behavior: "smooth",
                          block: "center",
                        });
                      }, 90);
                    }}
                    className="text-[12px] text-sol-mist transition-colors hover:text-sol-ink"
                  >
                    {t.footer.samples}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelect("features")}
                    className="text-[12px] text-sol-mist transition-colors hover:text-sol-ink"
                  >
                    {t.footer.langPacks}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-sol-gold/70">{t.footer.colLinks}</p>
              <ul className="mt-2.5 space-y-1.5">
                <li>
                  <a
                    href={LINKS.discord}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[12px] text-sol-mist transition-colors hover:text-sol-ink"
                  >
                    {t.footer.discordInvite}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-9 rule-gold" />

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] text-sol-mist">
            Solstice v5.8.8 · By Exodus ({LINKS.handle})
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleMotion}
              aria-pressed={reduced}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-sol-mist transition-colors hover:border-sol-gold/40 hover:text-sol-ink"
            >
              {reduced ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              {reduced ? t.footer.motionOff : t.footer.motionOn}
            </button>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-sol-mist/60">
              {t.footer.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}