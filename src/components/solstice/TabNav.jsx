import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, MessageCircle } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useI18n } from "@/lib/i18n";
import { BRAND } from "@/lib/solstice-assets";
import { LINKS } from "@/lib/solstice-data";
import { TABS } from "@/lib/solstice-tabs";
import CountryFlag from "./CountryFlag";

export default function TabNav({ tab, onSelect, onOpenCheckout }) {
  const { lang, setLang, t, currentLanguage, languages } = useI18n();
  const rowRef = useRef(null);
  const buttonRefs = useRef([]);
  const langMenuRef = useRef(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!langOpen) return undefined;
    const onPointerDown = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setLangOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [langOpen]);

  useEffect(() => {
    const measure = () => {
      const index = TABS.findIndex((entry) => entry.id === tab);
      const el = buttonRefs.current[index];
      if (!el) return;
      setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
      const row = rowRef.current;
      if (row && row.scrollWidth > row.clientWidth) {
        row.scrollTo({ left: el.offsetLeft - 24, behavior: "smooth" });
      }
    };
    const raf = window.requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
    };
  }, [tab, lang]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto w-full max-w-[1400px] px-2.5 sm:px-6">
        <div
          className={`mt-2.5 rounded-2xl px-2.5 py-2 transition-all duration-500 sm:px-3 ${
            scrolled
              ? "glass shadow-[0_20px_70px_-30px_rgba(0,0,0,0.95)]"
              : "border border-white/[0.07] bg-[#0b0910]/80 backdrop-blur-xl"
          }`}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect("overview")}
              title="Solstice v5.9.0"
              className="flex shrink-0 items-center gap-2 rounded-lg px-1 py-1 transition-opacity hover:opacity-85"
            >
              <Image src={BRAND.logo} alt="Solstice" className="h-5 w-[82px] sm:h-6 sm:w-[102px]" fittingType="fit" />
              <span className="hidden rounded-full border border-sol-crimson/35 bg-sol-crimson/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sol-rose sm:inline-block">
                v5.9.0
              </span>
            </button>

            <div className="ml-auto flex items-center gap-1.5">
              {/* Language Switcher beside Discord */}
              <div ref={langMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setLangOpen((prev) => !prev)}
                  aria-haspopup="listbox"
                  aria-expanded={langOpen}
                  aria-label={t.nav.changeLang}
                  title={`${t.nav.changeLang} (${currentLanguage.native})`}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                    langOpen
                      ? "border-sol-gold/60 bg-sol-gold/10 text-sol-ink"
                      : "border-white/12 bg-white/[0.02] text-sol-ink/85 hover:border-sol-gold/45 hover:text-sol-ink"
                  }`}
                >
                  <CountryFlag code={currentLanguage.code} />
                  <span className="font-mono text-[10.5px] tracking-wide">{currentLanguage.short}</span>
                  <ChevronDown
                    className={`h-3 w-3 text-sol-mist transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {langOpen && (
                  <div
                    role="listbox"
                    aria-label={t.nav.changeLang}
                    className="sol-scroll absolute right-0 top-full z-[60] mt-2 max-h-[70vh] w-56 overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#120d1c]/98 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
                  >
                    {languages.map((entry) => {
                      const active = entry.code === lang;
                      return (
                        <button
                          key={entry.code}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            setLang(entry.code);
                            setLangOpen(false);
                          }}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-[12px] transition-colors ${
                            active
                              ? "border border-sol-gold/35 bg-[linear-gradient(135deg,rgba(239,68,84,0.22),rgba(245,158,11,0.16))] font-semibold text-sol-ink"
                              : "border border-transparent text-sol-mist hover:bg-white/[0.06] hover:text-sol-ink"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <CountryFlag code={entry.code} />
                            <span className="truncate" lang={entry.code === "th" ? "th" : undefined}>
                              {entry.native}
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-1.5">
                            <span
                              className={`rounded-md px-1.5 py-0.5 text-center font-mono text-[9px] font-semibold ${
                                active ? "bg-sol-gold/20 text-sol-gold" : "bg-white/[0.05] text-sol-mist/90"
                              }`}
                            >
                              {entry.short}
                            </span>
                            {active && <Check className="h-3.5 w-3.5 shrink-0 text-sol-gold" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <a
                href={LINKS.discord}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[11.5px] text-sol-ink/85 transition-colors hover:border-sol-gold/45 hover:text-sol-ink sm:inline-flex"
              >
                <MessageCircle className="h-3 w-3" />
                {t.nav.discord}
              </a>
              <button
                type="button"
                onClick={onOpenCheckout || (() => onSelect("pricing"))}
                className="sheen cta-grad shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold text-white shadow-[0_10px_34px_-14px_rgba(239,68,84,0.9)] transition-transform duration-300 hover:-translate-y-0.5 sm:px-3.5 sm:text-[11.5px]"
              >
                {t.nav.getLifetime}
              </button>
            </div>
          </div>

          <div
            ref={rowRef}
            role="tablist"
            aria-label="Solstice showcase tabs"
            className="relative mt-2 flex gap-1 overflow-x-auto rounded-full border border-white/[0.06] bg-black/30 p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <span
              aria-hidden="true"
              className="cta-grad absolute inset-y-1 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: pill.left, width: pill.width, opacity: pill.ready ? 1 : 0 }}
            />
            {TABS.map((entry, index) => (
              <button
                key={entry.id}
                ref={(node) => {
                  buttonRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                aria-selected={tab === entry.id}
                onClick={() => onSelect(entry.id)}
                className={`relative z-10 shrink-0 rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-colors duration-300 sm:px-4 ${
                  tab === entry.id ? "text-white" : "text-sol-mist hover:text-sol-ink"
                }`}
              >
                {t.nav.tabs[entry.id] || entry.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
