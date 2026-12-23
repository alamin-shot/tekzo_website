// Mock revenue data for analyzing successful product sales
export const REVENUE_DATA = {
  weekly: {
    label: "Weekly Revenue",
    total: 198700,
    growth: "+18.4%",
    avgOrder: 4140,
    items: [
      { name: "Mon", revenue: 14200, orders: 4 },
      { name: "Tue", revenue: 18500, orders: 5 },
      { name: "Wed", revenue: 24800, orders: 6 },
      { name: "Thu", revenue: 19400, orders: 5 },
      { name: "Fri", revenue: 32100, orders: 8 },
      { name: "Sat", revenue: 48500, orders: 12 },
      { name: "Sun", revenue: 41200, orders: 10 },
    ],
  },
  monthly: {
    label: "Monthly Revenue",
    total: 2255600,
    growth: "+24.2%",
    avgOrder: 4880,
    items: [
      { name: "Jan", revenue: 95000, orders: 24 },
      { name: "Feb", revenue: 112000, orders: 28 },
      { name: "Mar", revenue: 138500, orders: 32 },
      { name: "Apr", revenue: 124000, orders: 29 },
      { name: "May", revenue: 165200, orders: 36 },
      { name: "Jun", revenue: 182400, orders: 39 },
      { name: "Jul", revenue: 195000, orders: 41 },
      { name: "Aug", revenue: 210500, orders: 44 },
      { name: "Sep", revenue: 188000, orders: 38 },
      { name: "Oct", revenue: 225000, orders: 46 },
      { name: "Nov", revenue: 248000, orders: 51 },
      { name: "Dec", revenue: 272000, orders: 54 },
    ],
  },
  yearly: {
    label: "Yearly Revenue",
    total: 7200000,
    growth: "+38.6%",
    avgOrder: 5200,
    items: [
      { name: "2023", revenue: 850000, orders: 210 },
      { name: "2024", revenue: 1420000, orders: 340 },
      { name: "2025", revenue: 2180000, orders: 490 },
      { name: "2026 (YTD)", revenue: 2750000, orders: 580 },
    ],
  },
};

export const PERIODS: { id: Period; label: string }[] = [
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

export type Period = keyof typeof REVENUE_DATA;
