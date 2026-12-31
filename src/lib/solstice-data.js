const BASE = (import.meta.env.BASE_URL || "/").replace(/\/?$/, "/");
const asset = (rel) => `${BASE}${rel.replace(/^\/+/, "")}`;

export const LINKS = {
  discord: "https://discord.gg/FA4Zg5VGX8",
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
  { value: 156101, suffix: "+", label: "Waypoints", note: "plotted & cleaned" },
  { value: 705, suffix: "", label: "Built-in Routes", note: "ready to run" },
  { value: 125, suffix: "", label: "Characters", note: "incl. merged Traveler" },
  { value: 257, suffix: "", label: "Weapons", note: "ascension mapped" },
  { value: 24, suffix: "", label: "Regions", note: "incl. sub-regions" },
  { value: 17, suffix: "", label: "Languages", note: "15 official Genshin" },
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
  { name: "Great Red Sand", sub: true },
  { name: "Girdle of the Sands", sub: true },
  { name: "Fontaine", sub: false },
  { name: "Sea of Bygone Eras", sub: true },
  { name: "Natlan", sub: false },
  { name: "Ancient Sacred Mountain", sub: true },
  { name: "Nod-Krai", sub: false },
  { name: "Frost Moon", sub: true },
  { name: "Dunann Deep", sub: true },
  { name: "Snezhnaya", sub: false },
  { name: "Novokitezhgrad", sub: true },
  { name: "Wingspan Peak", sub: true },
  { name: "World Farming", sub: false },
];

export const LANGUAGES = [
  { code: "EN", native: "English", char: "Hu Tao", mat: "Silk Flower", region: "Liyue", ui: "Ascension Materials" },
  { code: "ZH", native: "简体中文", char: "胡桃", mat: "霓裳花", region: "璃月", ui: "突破材料" },
  { code: "ZH-TW", native: "繁體中文", char: "胡桃", mat: "霓裳花", region: "璃月", ui: "突破素材" },
  { code: "JA", native: "日本語", char: "フータオ", mat: "霓裳花", region: "璃月", ui: "突破素材" },
  { code: "KO", native: "한국어", char: "호두", mat: "예상꽃", region: "리월", ui: "돌파 소재" },
  { code: "RU", native: "Русский", char: "Ху Тао", mat: "Шелковица", region: "Ли Юэ", ui: "Материалы возвышения" },
  { code: "FR", native: "Français", char: "Hu Tao", mat: "Fleur de soie", region: "Liyue", ui: "Matériaux d'élévation" },
  { code: "DE", native: "Deutsch", char: "Hu Tao", mat: "Seidenblume", region: "Liyue", ui: "Aufstiegsmaterialien" },
  { code: "IT", native: "Italiano", char: "Hu Tao", mat: "Fiordiseta", region: "Liyue", ui: "Materiali d'ascensione" },
  { code: "TR", native: "Türkçe", char: "Hu Tao", mat: "İpek Çiçeği", region: "Liyue", ui: "Yükseltme Malzemeleri" },
  { code: "ID", native: "Indonesia", char: "Hu Tao", mat: "Bunga Sutra", region: "Liyue", ui: "Material Ascension" },
  { code: "PT", native: "Português", char: "Hu Tao", mat: "Flor de Seda", region: "Liyue", ui: "Materiais de Ascensão" },
  { code: "ES", native: "Español", char: "Hu Tao", mat: "Flor de seda", region: "Liyue", ui: "Materiales de Ascensión" },
  { code: "TH", native: "ไทย", char: "หูเถา", mat: "ดอกผ้าไหม", region: "ลี่เยว่", ui: "วัสดุพัฒนาตัวละคร" },
  { code: "VI", native: "Tiếng Việt", char: "Hồ Đào", mat: "Hoa Nghê Thường", region: "Liyue", ui: "Nguyên liệu đột phá" },
  { code: "FIL", native: "Filipino", char: "Hu Tao", mat: "Silk Flower", region: "Liyue", ui: "Ascension Materials", fallback: true },
  { code: "HI", native: "हिन्दी", char: "Hu Tao", mat: "Silk Flower", region: "Liyue", ui: "Ascension Materials", fallback: true },
];

export const CHANGELOG_RELEASES = [
  {
    version: "v5.9.0",
    badge: "Latest",
    date: "Current Release",
    summary: "Bloodmoon Obsidian default theme, Teyvat Expedition Atlas, split Sumeru sub-regions, added missing sub-regions (Wingspan Peak) & waypoints, 43 verified 1-WP World Bosses, and native Slash & Shika providers.",
    items: [
      {
        title: "Bloodmoon default + theme-reactive logo",
        copy: "Bloodmoon Obsidian is now the default look, with logo flags dynamically recoloring to match any chosen theme primary.",
      },
      {
        title: "Expedition Atlas, Sumeru & missing routes",
        copy: "Nation-tinted banners, Great Red Sand & Girdle of the Sands sub-regions, plus added missing sub-regions (Wingspan Peak) & 2,000+ waypoints.",
      },
      {
        title: "43 verified 1-WP World Bosses",
        copy: "Dedicated Bosses subtab with 1-waypoint arenas, 16 Elite reclassifications, and full bidirectional cooldown sync.",
      },
      {
        title: "Native Slash & Shika providers (4-way switcher)",
        copy: "Auto-scans <Genshin>\\S-GI-Next\\teleports for 1-by-1 Slash solstice.json (with .solstice.bak undo) and %USERPROFILE%\\.shikahub\\shika\\teleports for direct flat Shika TP_<n>.json (auto-wipes old TPs with .solstice-shika.bak undo).",
      },
    ],
  },
  {
    version: "v5.8.9",
    badge: "Major",
    date: "Puzzle Hub & 17 Languages",
    summary: "Introduced the Puzzle Guides Hub (Beta), all 15 official Genshin languages (17 total), 1-click Mark All Done, Wiki-accurate respawn timers, and refreshed Oculi.",
    items: [
      {
        title: "Puzzle Guides Hub (Beta)",
        copy: "41 Wiki-verified guides across 8 nations, 41 bundled preview images, 80 verified TP route links, and Beta YouTube links.",
      },
      {
        title: "All 15 official Genshin languages",
        copy: "Added Traditional Chinese, Korean, French, German, Italian & Turkish — 17 UI languages total with authentic HoYoverse names.",
      },
      {
        title: "Mark All Done & Wiki respawn timers",
        copy: "1-click Mark All Done in Queue & Loadouts, per-item cooldowns, 48h specialties, 12h commons, 4:00 AM elites, 24h/72h mats.",
      },
      {
        title: "Oculi refresh, ★ Favorites & 4K logo",
        copy: "Expanded Natlan Pyroculus to 253 pts, added 1-click ★ Favorites on every card, 14px scrollbars, and a defringed 4K logo.",
      },
    ],
  },
  {
    version: "v5.8.8",
    badge: "Archive",
    date: "Previous Release",
    summary: "Delivered v7.3 Snezhnaya coverage, Primogem estimates (Beta), crash-safe session restore, customizable map dots, and Solstice tooltips.",
    items: [
      {
        title: "Snezhnaya & v7.3 arsenal",
        copy: "Anastasya, Danica, Silverdawn, Torrents of Spring, Frostfairy Flower, Flockingweed, and Novokitezhgrad loops.",
      },
      {
        title: "Beta Primogem & runtime estimates",
        copy: "Estimated Primogems on Reroll queues & live map updates when excluding regions, plus configurable per-waypoint delay.",
      },
      {
        title: "Session restore & polished UI",
        copy: "Automatic crash recovery, resizable/customizable waypoint dots, gliding pill animations, and Solstice-themed tooltips.",
      },
    ],
  },
];

export const FAQ = [
  {
    q: "Does it support AntiAddict, Unicore, Slash, and Shika?",
    a: "Yes — all four are native, not bolted on. AntiAddict gets instant TP_<n>.json output with per-map sceneId stamping, Unicore gets a 1-click waypoints.json swap with Undo, Slash writes 1-by-1 solstice.json (sgi-teleports v1) into <Genshin Impact game>\\S-GI-Next\\teleports with .solstice.bak undo, and Shika automatically wipes old TPs and pastes flat TP_<n>.json directly into %USERPROFILE%\\.shikahub\\shika\\teleports (with .solstice-shika.bak Undo).",
  },
  {
    q: "Do I need to pay again for future updates?",
    a: "No. €1 is a one-time payment that includes every future build — new regions, new characters, new weapon routes, and features like the Puzzle Guides Hub and 43 verified 1-WP World Bosses. The built-in auto-updater pulls new versions in place while keeping your presets intact.",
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
    a: "Seventeen — all 15 official Genshin Impact languages (English, 简体中文, 繁體中文, 日本語, 한국어, Русский, Français, Deutsch, Italiano, Türkçe, Indonesia, Português (BR), Español, ไทย, Tiếng Việt) plus Filipino and हिन्दी. Names mirror the official HoYoverse client.",
  },
  {
    q: "What is inside the Puzzle Guides Hub and Bosses tab?",
    a: "The Puzzle Guides Hub (Beta) bundles 41 Wiki-verified guides across all 8 nations with preview images, step-by-step solve cards, 80 verified TP route links, and Beta YouTube links. The Enemies tab includes a dedicated Bosses subtab with 43 verified 1-waypoint arena routes and bidirectional respawn cooldown sync.",
  },
];