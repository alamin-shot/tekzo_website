"use client";

/**
 * Perks & Benefits Modal Content
 * Displays the benefits and perks of purchasing pre-owned devices
 */
export default function PerksContent() {
  // Warranty, returns and EMI for used phones come back when the shop confirms them
  const perks = [
    {
      icon: "✅",
      title: "Authenticity Guaranteed",
      desc: "Every device is verified for authenticity",
    },
    {
      icon: "🔍",
      title: "Thorough Inspection",
      desc: "70+ point quality check process",
    },
    {
      icon: "🎁",
      title: "Free Accessories",
      desc: "Charging cable and adapter included",
    },
  ];

  return (
    <div className="space-y-4">
      {perks.map((perk, idx) => (
        <div
          key={idx}
          className="flex items-start gap-4 p-4 bg-gradient-to-br from-teal-50 to-teal-50 rounded-xl border border-teal-200 hover:shadow-md transition-shadow"
        >
          <span className="text-3xl">{perk.icon}</span>
          <div>
            <h4 className="font-bold text-gray-900 mb-1">{perk.title}</h4>
            <p className="text-sm text-gray-600">{perk.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
