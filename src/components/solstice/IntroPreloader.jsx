import { useEffect, useState } from "react";
import { Image } from "@/components/ui/image";
import { ASSETS } from "@/lib/solstice-data";
import { prefersReducedMotion } from "@/lib/motion";

const SESSION_KEY = "solstice-intro-seen";

export default function IntroPreloader() {
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    let seen = null;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY);
    } catch {
      seen = null;
    }
    if (seen || prefersReducedMotion()) {
      setPhase("done");
      return;
    }

    setPhase("playing");
    document.body.style.overflow = "hidden";
    const leaveTimer = window.setTimeout(() => setPhase("leaving"), 1400);
    const finishTimer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* storage unavailable */
      }
      setPhase("done");
    }, 1780);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(finishTimer);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase === "done") document.body.style.overflow = "";
  }, [phase]);

  const skip = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* storage unavailable */
    }
    setPhase("done");
  };

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      aria-label="Solstice is starting"
      className={`fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#09060a] transition-all duration-500 ease-out ${
        phase === "leaving" ? "pointer-events-none scale-[1.03] opacity-0" : "opacity-100"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(700px 520px at 50% 46%, rgba(225,29,72,0.30), transparent 70%), radial-gradient(520px 380px at 62% 58%, rgba(251,113,133,0.14), transparent 70%)",
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 flex justify-between px-6 pt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-sol-mist/55"
      >
        <span className="intro-tick">X 1420 · Y 088</span>
        <span className="intro-tick" style={{ animationDelay: "0.35s" }}>
          scene 103
        </span>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 flex justify-between px-6 pb-6 font-mono text-[10px] uppercase tracking-[0.24em] text-sol-mist/55"
      >
        <span className="intro-tick" style={{ animationDelay: "0.7s" }}>
          705 routes
        </span>
        <span className="intro-tick" style={{ animationDelay: "1s" }}>
          v5.9.0
        </span>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="relative flex h-[292px] w-[292px] items-center justify-center">
          <div
            aria-hidden="true"
            className="intro-flare absolute h-44 w-44 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(239,68,84,0.9), rgba(245,158,11,0.35) 45%, transparent 72%)",
            }}
          />
          <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="150" cy="150" r="144" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <circle
              cx="150"
              cy="150"
              r="144"
              fill="none"
              stroke="url(#introRing)"
              strokeWidth="1.4"
              strokeLinecap="round"
              className="intro-ring"
            />
            <circle
              cx="150"
              cy="150"
              r="105"
              fill="none"
              stroke="rgba(228,190,120,0.45)"
              strokeWidth="1"
              strokeLinecap="round"
              className="intro-ring-inner"
            />
            <defs>
              <linearGradient id="introRing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ef4454" />
                <stop offset="55%" stopColor="#e4be78" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
          </svg>
          <Image
            src={ASSETS.logo}
            alt="Solstice"
            className="relative h-12 w-[218px]"
            fittingType="fit"
          />
        </div>
        <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.46em] text-sol-gold/75">
          Initialising route engine
        </p>
      </div>

      <button
        type="button"
        onClick={skip}
        className="absolute right-5 top-5 rounded-full border border-white/12 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.26em] text-sol-mist transition-colors hover:border-sol-gold/50 hover:text-sol-ink"
      >
        Skip
      </button>
    </div>
  );
}