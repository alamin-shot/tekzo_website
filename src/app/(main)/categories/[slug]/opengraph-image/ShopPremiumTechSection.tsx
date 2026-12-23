import { nodeOf } from "@/lib/render";
import type { JsonRecord } from "@/types/json";

interface ShopPremiumTechSectionProps {
  categoryInfo: JsonRecord;
  slug: string;
}

export default function ShopPremiumTechSection({ categoryInfo, slug }: ShopPremiumTechSectionProps) {
  return (
    <div
      style={{
        fontSize: 64,
        background: "#f8f9fa",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#1a1a1a",
        fontFamily: "sans-serif",
        flexDirection: "column",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 72,
          fontWeight: "bold",
          marginBottom: 20,
          color: "#2c3e50",
        }}
      >
        {nodeOf(categoryInfo?.name || slug.replace(/-/g, " "))}
      </div>
      <div style={{ fontSize: 32, opacity: 0.7, color: "#5a6c7d" }}>
        Shop Premium Tech Products at Tekzo
      </div>
    </div>
  );
}
