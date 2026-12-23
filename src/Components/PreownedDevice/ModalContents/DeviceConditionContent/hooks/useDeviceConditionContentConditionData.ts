import { useState } from "react";
import type { ConditionInfo } from "@/types/props/product";

export function useDeviceConditionContentConditionData() {
  const [activeTab, setActiveTab] = useState("fair");

  const conditionData: Record<string, ConditionInfo> = {
    fair: {
      color: "teal",
      howItLooks: {
        screen:
          "Scratches can be appeared which is slightly visible within 8-10 inches of eyesight.",
        body: "The device has visible scratches or dents.",
      },
      technicalCondition:
        "All our devices are 100% functional which is guaranteed. Any kind of issue in technical condition will fall under our 12-months limited warranty.",
      features: [
        { icon: "📱", text: "Fully functional device" },
        { icon: "✓", text: "Minor cosmetic wear" },
        { icon: "🔋", text: "80%+ battery health" },
        { icon: "📦", text: "Original accessories included (Limited Device)" },
      ],
    },
    good: {
      color: "blue",
      howItLooks: {
        screen:
          "Minor scratches that are barely visible from normal viewing distance.",
        body: "Light signs of use with minimal scratches or marks.",
      },
      technicalCondition:
        "All our devices are 100% functional which is guaranteed. Any kind of issue in technical condition will fall under our 12-months limited warranty.",
      features: [
        { icon: "📱", text: "Excellent functionality" },
        { icon: "✓", text: "Light cosmetic wear" },
        { icon: "🔋", text: "85%+ battery health" },
        { icon: "📦", text: "Original accessories included (Limited Device)" },
      ],
    },
    excellent: {
      color: "purple",
      howItLooks: {
        screen: "Near perfect condition with no visible scratches or marks.",
        body: "Minimal to no signs of use, looks almost brand new.",
      },
      technicalCondition:
        "All our devices are 100% functional which is guaranteed. Any kind of issue in technical condition will fall under our 12-months limited warranty.",
      features: [
        { icon: "📱", text: "Like-new performance" },
        { icon: "✓", text: "Minimal to no wear" },
        { icon: "🔋", text: "90%+ battery health" },
        { icon: "📦", text: "Original accessories included (Limited Device)" },
      ],
    },
  };

  const tabs = [
    { id: "fair", label: "FAIR", color: "teal" },
    { id: "good", label: "GOOD", color: "blue" },
    { id: "excellent", label: "EXCELLENT", color: "purple" },
  ];

  const currentCondition = conditionData[activeTab];
  const currentColor = currentCondition.color;

  return { tabs, activeTab, setActiveTab, currentColor, currentCondition };
}
