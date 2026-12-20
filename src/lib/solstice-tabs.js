export const TABS = [
  { id: "overview", label: "Overview", next: { id: "live-app", label: "Explore Live App" } },
  { id: "live-app", label: "Live App", next: { id: "route-engine", label: "Test Route Engine" } },
  { id: "route-engine", label: "Route Engine", next: { id: "features", label: "Explore Regions & Languages" } },
  { id: "features", label: "Features & World", next: { id: "pricing", label: "See Pricing" } },
  { id: "pricing", label: "Pricing & FAQ", next: { id: "overview", label: "Back to Overview" } },
];

const ALIASES = {
  overview: "overview",
  top: "overview",
  home: "overview",
  "live-app": "live-app",
  app: "live-app",
  preview: "live-app",
  "route-engine": "route-engine",
  pathing: "route-engine",
  map: "route-engine",
  features: "features",
  coverage: "features",
  languages: "features",
  world: "features",
  pricing: "pricing",
  faq: "pricing",
};

export function resolveTabId(hash) {
  const key = String(hash || "").replace(/^#/, "").trim().toLowerCase();
  return ALIASES[key] || "overview";
}

export function nextTabFor(id) {
  return TABS.find((tab) => tab.id === id)?.next || TABS[0].next;
}