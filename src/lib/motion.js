export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  if (document.documentElement.classList.contains("reduce-motion")) return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function applyMotionPreference(reduced) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("reduce-motion", Boolean(reduced));
  try {
    window.localStorage.setItem("solstice-reduce-motion", reduced ? "1" : "0");
  } catch {
    /* storage unavailable */
  }
}

export function readMotionPreference() {
  if (typeof window === "undefined") return false;
  try {
    const stored = window.localStorage.getItem("solstice-reduce-motion");
    if (stored === "1") return true;
    if (stored === "0") return false;
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}