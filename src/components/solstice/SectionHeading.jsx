import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, description, align = "center", className = "" }) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-sol-gold/85">{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2 className="mt-4 text-balance text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-sol-ink sm:text-4xl md:text-[2.9rem]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={160}>
          <p className="mt-5 text-pretty text-[15px] leading-relaxed text-sol-mist sm:text-base">{description}</p>
        </Reveal>
      )}
    </div>
  );
}