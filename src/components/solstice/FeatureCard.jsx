import GlassCard from "./GlassCard";

export default function FeatureCard({ eyebrow, title, copy, children, className = "", badge }) {
  return (
    <GlassCard className={`flex h-full flex-col p-5 sm:p-6 ${className}`}>
      <span aria-hidden="true" className="scanline-line" />
      <div className="flex items-center gap-2">
        <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-sol-gold/75">{eyebrow}</p>
        {badge && (
          <span className="ml-auto rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-sol-mist">
            {badge}
          </span>
        )}
      </div>
      <h3 className="mt-3 text-[19px] leading-tight tracking-tight text-sol-ink">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-sol-mist">{copy}</p>
      <div className="mt-5 flex-1">{children}</div>
    </GlassCard>
  );
}