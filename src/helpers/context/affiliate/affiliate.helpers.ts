export const sameId = (a: string | number | null | undefined, b: string | number) =>
  String(a ?? "").toLowerCase() === String(b).toLowerCase();

export const today = () => new Date().toISOString().split("T")[0];

export const shortDate = (d = new Date()) => d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export const rand4 = () => Math.floor(1000 + Math.random() * 9000);
