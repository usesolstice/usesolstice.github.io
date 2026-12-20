import { ZONES, useServerReset } from "@/lib/useServerReset";

export default function ResetClocks({ dense = false }) {
  const clocks = useServerReset();

  return (
    <div className={dense ? "flex flex-wrap gap-2" : "grid grid-cols-3 gap-2"}>
      {ZONES.map((zone) => (
        <div
          key={zone.key}
          className="min-w-[74px] rounded-lg border border-white/10 bg-black/25 px-2 py-1.5"
        >
          <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-sol-mist">
            {zone.label} reset
          </p>
          <p className="font-mono text-[12px] tabular-nums text-sol-ink">{clocks?.[zone.key] ?? "--:--:--"}</p>
        </div>
      ))}
    </div>
  );
}