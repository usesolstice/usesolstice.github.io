import { BRAND } from "./solstice-assets";
import { LIVE_CHARACTERS, LIVE_ENEMIES, LIVE_REROLL_ITEMS, LIVE_WEAPONS } from "./solstice-live-catalog";
import { PUZZLE_GUIDES, PUZZLE_REGIONS } from "./solstice-puzzles-data";
import { APP_REGION_TREE, REGION_GUIDES, REGION_MAP, REGION_ROUTES } from "./solstice-regions-data";

export const CHARACTERS = LIVE_CHARACTERS.map((entry) => ({
  ...entry,
  sub: `${entry.rarity}★ ${entry.type} · ${entry.version}`,
}));

export const WEAPONS = LIVE_WEAPONS.map((entry) => ({
  ...entry,
  sub: `${entry.rarity}★ ${entry.type} · ${entry.version}`,
}));

export const ENEMY_ROUTES = LIVE_ENEMIES;

export const REROLL_ITEMS = LIVE_REROLL_ITEMS;

export const APP_CATEGORIES = [
  { id: "characters", label: "Characters", count: 125, emblem: BRAND.categories.characters },
  { id: "weapons", label: "Weapons", count: 257, emblem: BRAND.categories.weapons },
  { id: "enemies", label: "Enemies", count: 332, emblem: BRAND.categories.enemies },
  { id: "reroll", label: "Reroll", count: 35, emblem: BRAND.categories.reroll },
];

export const PUZZLE_CATEGORY = {
  id: "puzzles",
  label: "Puzzle Guides",
  count: PUZZLE_GUIDES.length,
  emblem: BRAND.categories.puzzles,
  beta: true,
};

export const APP_ITEMS = {
  characters: CHARACTERS,
  weapons: WEAPONS,
  enemies: ENEMY_ROUTES,
  reroll: REROLL_ITEMS,
};

export const ALL_REGION_ROUTES = Object.values(REGION_ROUTES).flat();

export const ALL_ITEMS = [...CHARACTERS, ...WEAPONS, ...ENEMY_ROUTES, ...REROLL_ITEMS, ...ALL_REGION_ROUTES];

export const APP_REGIONS = APP_REGION_TREE.flatMap((node) => [
  { id: node.id, name: node.name, emblem: node.emblem, count: node.count },
  ...(node.children || []).map((child) => ({
    id: child.id,
    name: child.name,
    emblem: child.emblem,
    count: child.count,
    nested: true,
    parentId: node.id,
  })),
]);

export { APP_REGION_TREE, PUZZLE_GUIDES, PUZZLE_REGIONS, REGION_GUIDES, REGION_MAP, REGION_ROUTES };

export const EMBLEM_REGIONS = [
  { name: "Mondstadt", emblem: BRAND.regions.mondstadt, sub: false },
  { name: "Liyue", emblem: BRAND.regions.liyue, sub: false },
  { name: "Inazuma", emblem: BRAND.regions.inazuma, sub: false },
  { name: "Sumeru", emblem: BRAND.regions.sumeru, sub: false },
  { name: "Fontaine", emblem: BRAND.regions.fontaine, sub: false },
  { name: "Natlan", emblem: BRAND.regions.natlan, sub: false },
  { name: "Nod-Krai", emblem: BRAND.regions.nodkrai, sub: false },
  { name: "Snezhnaya", emblem: BRAND.regions.snezhnaya, sub: false },
  { name: "Novokitezhgrad", emblem: BRAND.regions.novokitezhgrad, sub: true },
  { name: "Temple of Space", emblem: BRAND.regions.temple_of_space, sub: true },
  { name: "Frost Moon", emblem: BRAND.regions.frost_moon, sub: true },
  { name: "Ancient Sacred Mountain", emblem: BRAND.regions.ancient_sacred_mountain, sub: true },
  { name: "World Farming", emblem: BRAND.regions.world, sub: false },
];
