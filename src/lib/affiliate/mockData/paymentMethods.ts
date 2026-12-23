import type { AffiliatePaymentMethod } from "@/types/affiliate";

export const initialPaymentMethods: AffiliatePaymentMethod[] = [
  {
    id: "PM-01",
    type: "bank",
    name: "Bank Transfer (BEFTN/NPSB)",
    bankName: "The City Bank Limited",
    accountName: "Kawsar Hussain",
    accountNumber: "15038924821",
    maskedNumber: "•••• •••• 4821",
    branch: "Banani Branch, Dhaka",
    routingNumber: "225272635",
    isDefault: true,
    createdAt: "2025-01-20",
  },
  {
    id: "PM-02",
    type: "bkash",
    name: "bKash Mobile Banking",
    walletNumber: "+880 1712-345678",
    maskedNumber: "01712 ••• 678",
    accountType: "Personal",
    isDefault: false,
    createdAt: "2025-02-15",
  },
  {
    id: "PM-03",
    type: "nagad",
    name: "Nagad Mobile Banking",
    walletNumber: "+880 1819-432109",
    maskedNumber: "01819 ••• 109",
    accountType: "Personal",
    isDefault: false,
    createdAt: "2025-03-05",
  },
];
