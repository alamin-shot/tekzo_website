import { formatOutletTime } from "@/lib/outletFormat";
import { FiSmartphone, FiShield, FiTool } from "react-icons/fi";

// formatTime / capitalize moved to lib/outletFormat.ts (shared with the other outlet page)
export const formatTime = formatOutletTime;

export const SERVICES = [
  {
    icon: <FiSmartphone />,
    title: "Live Demo",
    desc: "Hands-on experience with the latest devices.",
  },
  {
    icon: <FiShield />,
    title: "Official Warranty",
    desc: "Guaranteed authentic products with support.",
  },
  {
    icon: <FiTool />,
    title: "Quick Repair",
    desc: "On-site diagnostics and minor hardware fixes.",
  },
];
