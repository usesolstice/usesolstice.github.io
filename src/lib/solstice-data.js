const BASE = (import.meta.env.BASE_URL || "/").replace(/\/?$/, "/");
const asset = (rel) => `${BASE}${rel.replace(/^\/+/, "")}`;

export const LINKS = {
  discord: "https://discord.com/invite/zbTtxY4sZ",
  site: "https://usesolstice.github.io",
  handle: "cs_idealtick_hater",
  stripe: "https://buy.stripe.com/28E9AU8Yo5pR2Gce6pfMA07",
  funpay: "https://funpay.com/en/lots/offer?id=84139868",
};

export const ASSETS = {
  logo: asset("assets/solstice-logo.png"),
  primogem: asset("assets/primogem-reroll.png"),
  templeOfSpace: asset("assets/emblems/temple_of_space.png"),
  frostMoon: asset("assets/emblems/frost_moon.png"),
  ancientSacredMountain: asset("assets/emblems/ancient_sacred_mountain.png"),
  world: asset("assets/emblems/world.png"),
  rainbowdrop: asset("assets/items/rainbowdrop_crystal.png"),
  fairyWormwood: asset("assets/items/fairy_wormwood.png"),
  frostfairyFlower: asset("assets/items/frostfairy_flower.png"),
  mechLegend: asset("assets/wiki/mech_local_legend.png"),
};

export const STATS = [
  { value: 133179, suffix: "+", label: "Waypoints", note: "plotted & cleaned" },
  { value: 611, suffix: "", label: "Built-in Routes", note: "ready to run" },
  { value: 125, suffix: "", label: "Characters", note: "incl. merged Traveler" },
  { value: 257, suffix: "", label: "Weapons", note: "ascension mapped" },
  { value: 21, suffix: "", label: "Regions", note: "incl. sub-regions" },
  { value: 11, suffix: "", label: "Languages", note: "official naming" },
];

export const REGION_CHIPS = [
  { name: "Mondstadt", sub: false },
  { name: "Dragonspine", sub: true },
  { name: "Temple of Space", sub: true },
  { name: "Windrest Peak", sub: true },
  { name: "Liyue", sub: false },
  { name: "Chenyu Vale", sub: true },
  { name: "The Upper Chasm", sub: true },
  { name: "The Chasm — Underground Mines", sub: true },
  { name: "Inazuma", sub: false },
  { name: "Enkanomiya", sub: true },
  { name: "Sumeru", sub: false },
  { name: "Fontaine", sub: false },
  { name: "Sea of Bygone Eras", sub: true },
  { name: "Natlan", sub: false },
  { name: "Ancient Sacred Mountain", sub: true },
  { name: "Nod-Krai", sub: false },
  { name: "Frost Moon", sub: true },
  { name: "Dunann Deep", sub: true },
  { name: "Snezhnaya", sub: false },
  { name: "Novokitezhgrad", sub: true },
  { name: "World Farming", sub: false },
];

export const LANGUAGES = [
  { code: "EN", native: "English", char: "Hu Tao", mat: "Silk Flower", region: "Liyue", ui: "Ascension Materials" },
  { code: "ZH", native: "简体中文", char: "胡桃", mat: "霓裳花", region: "璃月", ui: "突破材料" },
  { code: "JA", native: "日本語", char: "フータオ", mat: "霓裳花", region: "璃月", ui: "突破素材" },
  { code: "RU", native: "Русский", char: "Ху Тао", mat: "Шелковый цветок", region: "Ли Юэ", ui: "Материалы возвышения" },
  { code: "ID", native: "Indonesia", char: "Hu Tao", mat: "Bunga Sutra", region: "Liyue", ui: "Material Ascension" },
  { code: "PT", native: "Português", char: "Hu Tao", mat: "Flor de Seda", region: "Liyue", ui: "Materiais de Ascensão" },
  { code: "ES", native: "Español", char: "Hu Tao", mat: "Flor de Seda", region: "Liyue", ui: "Materiales de Ascensión" },
  { code: "TH", native: "ไทย", char: "หูเถา", mat: "ดอกผ้าไหม", region: "ลี่เยว่", ui: "วัสดุพัฒนาตัวละคร" },
  { code: "VI", native: "Tiếng Việt", char: "Hồ Đào", mat: "Hoa Lụa", region: "Liyue", ui: "Nguyên liệu đột phá" },
  { code: "FIL", native: "Filipino", char: "Hu Tao", mat: "Silk Flower", region: "Liyue", ui: "Ascension Materials", fallback: true },
  { code: "HI", native: "हिन्दी", char: "Hu Tao", mat: "Silk Flower", region: "Liyue", ui: "Ascension Materials", fallback: true },
];

export const FAQ = [
  {
    q: "Does it support both AntiAddict and Unicore?",
    a: "Yes — both are native, not bolted on. AntiAddict gets instant TP_<n>.json output with per-map sceneId stamping; Unicore gets a 1-click waypoints.json swap with an instant Undo backup. Switch exporters per run, or keep both configured side by side.",
  },
  {
    q: "Do I need to pay again for future updates?",
    a: "No. €1 is a one-time payment that includes every future build — new regions, new characters, new weapon routes. The built-in auto-updater pulls new versions in place, so your presets and custom folders stay exactly where they are.",
  },
  {
    q: "Are my sceneIds handled automatically?",
    a: "Always. Every route carries its own map context, so Solstice stamps the correct sceneId — 3, 5, 6, 9, 101, 102 or 103 — the moment a file is written. No manual editing, no desync between the route and the map you are actually standing on.",
  },
  {
    q: "Can I use my own custom .json routes?",
    a: "Yes. Drag any .json into the app, or point Solstice at a Local Override folder so your own packs load alongside the built-in ones. Custom routes go through the same smoothing pass and the same exporter, and survive updates untouched.",
  },
  {
    q: "Which languages are included?",
    a: "Eleven: English, 简体中文, 日本語, Русский, Indonesia, Português (BR), Español, ไทย, Tiếng Việt, Filipino and हिन्दी. Names mirror the official HoYoverse client — real in-game naming for characters, weapons, materials, specialties, enemies and regions, never machine phonetics.",
  },
  {
    q: "Can I test before buying?",
    a: "Yes. Free sample packs are ready to drop straight into your AntiAddict or Unicore folder — run them first, compare the pathing to whatever you use today, and buy only if the difference is obvious. It usually is.",
  },
];