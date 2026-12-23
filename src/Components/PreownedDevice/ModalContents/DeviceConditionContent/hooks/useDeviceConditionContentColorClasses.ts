import type { ConditionClassSet } from "@/types/props/product";

export function useDeviceConditionContentColorClasses() {
  const colorClasses: Record<string, ConditionClassSet> = {
    teal: {
      activeBg: "bg-gradient-to-r from-teal-500 to-teal-500",
      activeBorder: "border-teal-400",
      activeText: "text-white",
      inactiveBorder: "border-gray-200",
      inactiveText: "text-gray-600",
      inactiveBg: "bg-white",
      badgeBg: "bg-teal-100",
      badgeText: "text-teal-700",
      iconBg: "bg-gradient-to-br from-teal-500 to-teal-600",
    },
    blue: {
      activeBg: "bg-gradient-to-r from-blue-500 to-blue-600",
      activeBorder: "border-blue-400",
      activeText: "text-white",
      inactiveBorder: "border-gray-200",
      inactiveText: "text-gray-600",
      inactiveBg: "bg-white",
      badgeBg: "bg-blue-100",
      badgeText: "text-blue-700",
      iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
    },
    purple: {
      activeBg: "bg-gradient-to-r from-purple-500 to-purple-600",
      activeBorder: "border-purple-400",
      activeText: "text-white",
      inactiveBorder: "border-gray-200",
      inactiveText: "text-gray-600",
      inactiveBg: "bg-white",
      badgeBg: "bg-purple-100",
      badgeText: "text-purple-700",
      iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
    },
  };

  return { colorClasses };
}
