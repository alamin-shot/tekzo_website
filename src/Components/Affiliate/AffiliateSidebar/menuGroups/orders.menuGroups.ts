import { User, MapPin, ShieldAlert } from "lucide-react";

export const buildMenuGroupsPart2 = [
  {
    title: "Account",
    items: [
      {
        id: "profile",
        name: "Partner Profile",
        href: "/affiliate-program/profile",
        icon: User,
        gradient: "from-[#32ADE6] to-[#007AFF]",
        shadow: "shadow-[0_2px_8px_rgba(50,173,230,0.4)]",
      },
      {
        id: "addresses",
        name: "Address Book",
        href: "/affiliate-program/address-book",
        icon: MapPin,
        gradient: "from-[#009688] to-[#34C759]",
        shadow: "shadow-[0_2px_8px_rgba(0,150,136,0.4)]",
      },
      {
        id: "danger",
        name: "Danger Zone",
        href: "/affiliate-program/danger-zone",
        icon: ShieldAlert,
        gradient: "from-[#FF3B30] to-[#E02424]",
        shadow: "shadow-[0_2px_8px_rgba(255,59,48,0.4)]",
      },
    ],
  },
];
