export interface CategoryMeta {
  order: number;
  highlight: boolean;
  color: string;
}

export interface CategoryOrderConfig {
  description: string;
  categories: Array<{ name: string; order: number; highlight: boolean; color: string }>;
  default_order: number;
  default_color: string;
  default_highlight: boolean;
}

const CATEGORY_ORDER_CONFIG: CategoryOrderConfig = {
  description:
    "Category ordering and highlighting configuration. Edit manually to define your preferred category order and visual emphasis. Category names must match the L1 category names used in the product data.",
  categories: [
    { name: "Sülearvutid", order: 1, highlight: true, color: "#FF6B6B" },
    { name: "Monitorid", order: 5, highlight: false, color: "" },
    { name: "Arvuti lisaseadmed", order: 3, highlight: true, color: "#4ECDC4" },
    { name: "Lauarvuti osad", order: 8, highlight: false, color: "" },
    { name: "Lauarvuti osad kasut.", order: 5, highlight: false, color: "" },
    { name: "Sülearvutid kasut.", order: 2, highlight: true, color: "#45B7D1" },
    { name: "Sülearvuti osad kasut.", order: 7, highlight: false, color: "" },
    { name: "Toiteseadmed", order: 11, highlight: false, color: "" },
    { name: "Printerid, toonerid", order: 9, highlight: false, color: "" },
    { name: "Heli seadmed", order: 10, highlight: false, color: "" },
    { name: "Kaabel", order: 12, highlight: false, color: "" },
    { name: "Mängud", order: 20, highlight: false, color: "" },
    { name: "Mälukaartid", order: 13, highlight: false, color: "" },
    { name: "Raadio seadmed", order: 14, highlight: false, color: "" },
    { name: "Video devices", order: 15, highlight: false, color: "" },
    { name: "Adapter", order: 16, highlight: false, color: "" },
    { name: "Adapterid", order: 17, highlight: false, color: "" },
    { name: "Kassaseadmed", order: 18, highlight: false, color: "" },
    { name: "Desktop kasutatud", order: 4, highlight: false, color: "" },
    { name: "Muu", order: 99, highlight: false, color: "" },
    { name: "Sülearvuti osad kasut.", order: 7, highlight: false, color: "" },
    { name: "Toiteseadmed", order: 8, highlight: false, color: "" },
    { name: "Printerid, toonerid", order: 9, highlight: false, color: "" },
    { name: "Heli seadmed", order: 10, highlight: false, color: "" },
    { name: "Kaabel", order: 11, highlight: false, color: "" },
    { name: "Mängud", order: 12, highlight: false, color: "" },
    { name: "Mälukaartid", order: 13, highlight: false, color: "" },
    { name: "Raadio seadmed", order: 14, highlight: false, color: "" },
    { name: "Video devices", order: 15, highlight: false, color: "" },
    { name: "Adapter", order: 16, highlight: false, color: "" },
    { name: "Adapterid", order: 17, highlight: false, color: "" },
    { name: "Kassaseadmed", order: 18, highlight: false, color: "" },
    { name: "Desktop kasutatud", order: 19, highlight: false, color: "" },
    { name: "Muu", order: 99, highlight: false, color: "" },
  ],
  default_order: 50,
  default_color: "",
  default_highlight: false,
};

// Build a lookup map from category name to meta
const categoryMap = new Map<string, CategoryMeta>();
for (const entry of CATEGORY_ORDER_CONFIG.categories) {
  categoryMap.set(entry.name, {
    order: entry.order,
    highlight: entry.highlight,
    color: entry.color,
  });
}

export function getCategoryMeta(categoryName: string): CategoryMeta {
  const meta = categoryMap.get(categoryName.trim());
  if (meta) return meta;
  return {
    order: CATEGORY_ORDER_CONFIG.default_order,
    highlight: CATEGORY_ORDER_CONFIG.default_highlight,
    color: CATEGORY_ORDER_CONFIG.default_color,
  };
}

export function getSortedCategoryNames(categoryNames: string[]): string[] {
  return [...categoryNames].sort((a, b) => {
    const metaA = getCategoryMeta(a);
    const metaB = getCategoryMeta(b);
    if (metaA.order !== metaB.order) return metaA.order - metaB.order;
    return a.localeCompare(b);
  });
}

export function getHighlightedCategories(): string[] {
  return CATEGORY_ORDER_CONFIG.categories
    .filter((c) => c.highlight)
    .map((c) => c.name);
}

export default CATEGORY_ORDER_CONFIG;