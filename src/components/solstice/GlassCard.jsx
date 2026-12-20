import { useRef } from "react";
import { cn } from "@/lib/utils";

export default function GlassCard({ children, className = "", spotlight = true, hoverBorder = true, ...rest }) {
  const ref = useRef(null);

  const handleMove = (event) => {
    const el = ref.current;
    if (!el || !spotlight) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
    el.style.setProperty("--spot", "0.16");
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.setProperty("--spot", "0");
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "group relative overflow-hidden rounded-2xl glass",
        hoverBorder && "transition-colors duration-500 hover:border-sol-crimson/35",
        className
      )}
      style={
        spotlight
          ? {
              backgroundImage:
                "radial-gradient(340px circle at var(--mx, 50%) var(--my, 0%), rgba(239,68,84,var(--spot,0)), transparent 68%)",
            }
          : undefined
      }
      {...rest}
    >
      {children}
    </div>
  );
}