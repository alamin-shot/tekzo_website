// Declared colors for the 4 slices: top 3 products + 4th "Other"
export const COLORS = [
  "#007AFF", // #1 Top Product - Electric Blue
  "#10B981", // #2 Top Product - Emerald
  "#F59E0B", // #3 Top Product - Amber Gold
  "#8B5CF6", // #4 Other Products - Purple
];

// Product sales breakdown data for 4 sections across Daily, Weekly, Monthly, Yearly
export const PIE_DATA = {
  daily: {
    label: "Daily Product Sales",
    totalSales: 62000,
    topProduct: "iPhone 16 Pro Max MagSafe Case",
    items: [
      { name: "iPhone 16 Pro Max MagSafe Case", value: 40, revenue: 24800, rank: "#1 Best Seller", color: COLORS[0] },
      { name: "Tekzo HyperCharge 65W GaN", value: 26, revenue: 16120, rank: "#2 Top Seller", color: COLORS[1] },
      { name: "AirPods Pro 2 ANC Wireless", value: 20, revenue: 12400, rank: "#3 Top Seller", color: COLORS[2] },
      { name: "Other Products", value: 14, revenue: 8680, rank: "Remaining 12 Items", color: COLORS[3] },
    ],
  },
  weekly: {
    label: "Weekly Product Sales",
    totalSales: 198700,
    topProduct: "iPhone 16 Pro Max MagSafe Case",
    items: [
      { name: "iPhone 16 Pro Max MagSafe Case", value: 38, revenue: 75500, rank: "#1 Best Seller", color: COLORS[0] },
      { name: "Anker 737 Power Bank 140W", value: 27, revenue: 53650, rank: "#2 Top Seller", color: COLORS[1] },
      { name: "Baseus Metal Gravity Car Mount", value: 21, revenue: 41720, rank: "#3 Top Seller", color: COLORS[2] },
      { name: "Other Products", value: 14, revenue: 27830, rank: "Remaining 18 Items", color: COLORS[3] },
    ],
  },
  monthly: {
    label: "Monthly Product Sales",
    totalSales: 2255600,
    topProduct: "iPhone 16 Pro Max MagSafe Case",
    items: [
      { name: "iPhone 16 Pro Max MagSafe Case", value: 35, revenue: 789460, rank: "#1 Best Seller", color: COLORS[0] },
      { name: "Apple Watch Ultra Ocean Band", value: 28, revenue: 631560, rank: "#2 Top Seller", color: COLORS[1] },
      { name: "Tekzo HyperCharge 65W GaN", value: 22, revenue: 496230, rank: "#3 Top Seller", color: COLORS[2] },
      { name: "Other Products", value: 15, revenue: 338350, rank: "Remaining 42 Items", color: COLORS[3] },
    ],
  },
  yearly: {
    label: "Yearly Product Sales",
    totalSales: 7200000,
    topProduct: "iPhone 16 Pro Series Gear",
    items: [
      { name: "iPhone 16 Pro Series Gear", value: 36, revenue: 2592000, rank: "#1 Best Seller", color: COLORS[0] },
      { name: "Tekzo Fast Charge Ecosystem", value: 29, revenue: 2088000, rank: "#2 Top Seller", color: COLORS[1] },
      { name: "AirPods & Audio Accessories", value: 21, revenue: 1512000, rank: "#3 Top Seller", color: COLORS[2] },
      { name: "Other Products", value: 14, revenue: 1008000, rank: "Remaining 86 Items", color: COLORS[3] },
    ],
  },
};

export type Period = keyof typeof PIE_DATA;

export const PERIODS: { id: Period; label: string }[] = [
  { id: "daily", label: "Daily" },
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

// Donut geometry (SVG user units)
export const CX = 100;

export const CY = 100;

export const R_OUT = 85;

export const R_IN = 45;

export const GAP_DEG = 3;
