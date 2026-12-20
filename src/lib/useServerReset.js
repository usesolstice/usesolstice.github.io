import { useEffect, useState } from "react";

export const ZONES = [
  { key: "asia", label: "Asia", offset: 8 },
  { key: "eu", label: "EU", offset: 1 },
  { key: "na", label: "NA", offset: -5 },
];

function msUntilReset(offsetHours, now) {
  const day = 86400000;
  const local = now + offsetHours * 3600000;
  const sinceMidnight = ((local % day) + day) % day;
  const target = 4 * 3600000;
  return sinceMidnight < target ? target - sinceMidnight : day - sinceMidnight + target;
}

export function formatClock(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(total / 3600)).padStart(2, "0");
  const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export function useServerReset() {
  const [clocks, setClocks] = useState(null);

  useEffect(() => {
    const update = () => {
      const now = Date.now();
      const next = {};
      for (const zone of ZONES) next[zone.key] = formatClock(msUntilReset(zone.offset, now));
      setClocks(next);
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return clocks;
}