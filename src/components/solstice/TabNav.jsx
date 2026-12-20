import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Image } from "@/components/ui/image";
import { BRAND } from "@/lib/solstice-assets";
import { LINKS } from "@/lib/solstice-data";
import { TABS } from "@/lib/solstice-tabs";

export default function TabNav({ tab, onSelect, onOpenCheckout }) {
  const rowRef = useRef(null);
  const buttonRefs = useRef([]);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [tab]);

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
              title="Solstice v5.8.8"
              className="flex shrink-0 items-center gap-2 rounded-lg px-1 py-1 transition-opacity hover:opacity-85"
            >
              <Image src={BRAND.logo} alt="Solstice" className="h-5 w-[86px] sm:h-6 sm:w-[102px]" fittingType="fit" />
              <span className="hidden rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[9px] text-sol-mist sm:inline-block">
                v5.8.8
              </span>
            </button>

            <div className="ml-auto flex items-center gap-1.5">
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[11.5px] text-sol-ink/85 transition-colors hover:border-sol-gold/45 hover:text-sol-ink sm:inline-flex"
              >
                <MessageCircle className="h-3 w-3" />
                Discord
              </a>
              <button
                type="button"
                onClick={onOpenCheckout || (() => onSelect("pricing"))}
                className="sheen cta-grad rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold text-white shadow-[0_10px_34px_-14px_rgba(239,68,84,0.9)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Get €1 Lifetime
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
                {entry.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}